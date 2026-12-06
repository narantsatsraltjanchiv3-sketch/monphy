/**
 * Counting MonPhy AI use in DynamoDB (Usage table: userId + sk).
 *
 *   { userId, sk: 'plan',          plan, until }        the student's paid plan (until = ISO time)
 *   { userId, sk: 'q#2026-12-05',  n, expiresAt }       questions asked that day (UB time)
 *   { userId, sk: 'a#2026-12',     n, expiresAt }       animations made that month
 *   { userId, sk: 'b#2026-12',     n, expiresAt }       Pro/Max questions answered by the best model that month
 *   { userId, sk: 'c#2026-12',     n, expiresAt }       what this student's answers cost MonPhy that month (micro-USD)
 *   { userId: '#global', sk: 'free#2026-12-05', n }     all free questions that day (budget guard)
 *
 * Counting is atomic: "add 1 only if still under the limit", so two requests at the same moment
 * can never go over. If Gemini then fails, the count is given back (refund).
 * Nothing here stores questions, answers or keys.
 */
import { ConditionalCheckFailedException } from '@aws-sdk/client-dynamodb'
import { GetCommand, PutCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb'
import { db } from '../lib/db'
import { env } from '../lib/env'
import { usdToMicros } from './pricing'
import { dayKey, isPlanId, monthKey, nextDayReset, nextMonthReset, PLANS, type Plan, type PlanId } from './plans'

export type Meter = 'question' | 'animation'
export type UsageSummary = {
  plan: PlanId
  until: string | null
  questions: { used: number; limit: number; resetsAt: string }
  animations: { used: number; limit: number; resetsAt: string }
  /** Pro/Max: questions this month on the best model (after that: standard model). */
  best: { used: number; limit: number; resetsAt: string }
  /** Pro/Max money limit this month, in micro-USD (null = no money limit). */
  budget: { used: number; limit: number; resetsAt: string } | null
}

const GLOBAL = '#global'
const DAY_S = 86_400

const meterKey = (meter: Meter, now: Date) => (meter === 'question' ? `q#${dayKey(now)}` : `a#${monthKey(now)}`)
/** Counters delete themselves (DynamoDB TTL) a while after they stop mattering. */
const expiry = (meter: Meter, now: Date) => Math.floor(now.getTime() / 1000) + (meter === 'question' ? 3 : 40) * DAY_S

export const limitOf = (plan: Plan, meter: Meter) => (meter === 'question' ? plan.questionsPerDay : plan.animationsPerMonth)

/** The student's current plan. An expired paid plan counts as free. */
export async function getPlan(userId: string, now = new Date()): Promise<{ plan: Plan; until: string | null }> {
  const out = await db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: 'plan' } }))
  const item = out.Item
  if (item && isPlanId(item.plan) && item.plan !== 'free' && typeof item.until === 'string' && Date.parse(item.until) > now.getTime())
    return { plan: PLANS[item.plan], until: item.until }
  return { plan: PLANS.free, until: null }
}

/** Give a student a plan until a date (used by the admin script now, by payments later). */
export async function setPlan(userId: string, plan: PlanId, until: string | null, note?: string) {
  await db().send(
    new PutCommand({ TableName: env.usageTable, Item: { userId, sk: 'plan', plan, until, note, updatedAt: new Date().toISOString() } }),
  )
}

async function increment(userId: string, sk: string, limit: number, expiresAt?: number): Promise<number | null> {
  try {
    const out = await db().send(
      new UpdateCommand({
        TableName: env.usageTable,
        Key: { userId, sk },
        UpdateExpression: expiresAt ? 'ADD #n :one SET expiresAt = :exp' : 'ADD #n :one',
        ConditionExpression: 'attribute_not_exists(#n) OR #n < :limit',
        ExpressionAttributeNames: { '#n': 'n' },
        ExpressionAttributeValues: { ':one': 1, ':limit': limit, ...(expiresAt ? { ':exp': expiresAt } : {}) },
        ReturnValues: 'UPDATED_NEW',
      }),
    )
    return Number(out.Attributes?.n ?? 1)
  } catch (e) {
    if (e instanceof ConditionalCheckFailedException || (e as { name?: string })?.name === 'ConditionalCheckFailedException') return null
    throw e
  }
}

async function decrement(userId: string, sk: string) {
  await db().send(
    new UpdateCommand({
      TableName: env.usageTable,
      Key: { userId, sk },
      UpdateExpression: 'ADD #n :minus',
      ConditionExpression: '#n > :zero',
      ExpressionAttributeNames: { '#n': 'n' },
      ExpressionAttributeValues: { ':minus': -1, ':zero': 0 },
    }),
  ).catch(() => undefined) // a lost refund only costs the student one question; never fail the request
}

export type ReserveResult =
  | {
      ok: true
      refund: () => Promise<void>
      /** answer with the best model */
      best: boolean
      /** the best model couldn't answer (overloaded/slow): give its monthly share back */
      refundBest: () => Promise<void>
    }
  | { ok: false; reason: 'limit' | 'plan_required' | 'free_cap' | 'budget' }

/**
 * Take one question/animation from the student's allowance.
 * - plan_required: this plan has no animations
 * - limit:         used up for today (questions) or this month (animations)
 * - budget:        this month's money limit (Pro $4.50, Max $14) is used up
 * - free_cap:      all free questions for today across MonPhy are used (protects the budget /
 *                  the free Gemini key's daily quota). Paid plans are not affected.
 */
export async function reserve(userId: string, plan: Plan, meter: Meter, now = new Date(), opts: { wantBest?: boolean } = {}): Promise<ReserveResult> {
  const limit = limitOf(plan, meter)
  if (limit <= 0) return { ok: false, reason: 'plan_required' }
  if (plan.costCapUsd !== null && (await spentMicros(userId, now)) >= usdToMicros(plan.costCapUsd))
    return { ok: false, reason: 'budget' }

  const sk = meterKey(meter, now)
  const used = await increment(userId, sk, limit, expiry(meter, now))
  if (used === null) return { ok: false, reason: 'limit' }

  let globalSk: string | null = null
  if (plan.id === 'free' && env.globalFreeDailyLimit > 0) {
    globalSk = `free#${dayKey(now)}`
    const total = await increment(GLOBAL, globalSk, env.globalFreeDailyLimit, Math.floor(now.getTime() / 1000) + 3 * DAY_S)
    if (total === null) {
      await decrement(userId, sk)
      return { ok: false, reason: 'free_cap' }
    }
  }

  // Best model: always for animations (paid plans only); for questions while this month's share lasts.
  // wantBest = false: smart model choice found an easy question → standard model, share not used.
  let bestSk: string | null = null
  let best = meter === 'animation'
  if (meter === 'question' && plan.bestPerMonth > 0 && opts.wantBest !== false) {
    const sk2 = `b#${monthKey(now)}`
    if ((await increment(userId, sk2, plan.bestPerMonth, expiry('animation', now))) !== null) {
      bestSk = sk2
      best = true
    }
  }

  let refunded = false
  return {
    ok: true,
    best,
    refundBest: async () => {
      if (bestSk && !refunded) {
        await decrement(userId, bestSk)
        bestSk = null
      }
    },
    refund: async () => {
      if (refunded) return
      refunded = true
      await decrement(userId, sk)
      if (globalSk) await decrement(GLOBAL, globalSk)
      if (bestSk) await decrement(userId, bestSk)
    },
  }
}

const costKey = (now: Date) => `c#${monthKey(now)}`

/** What this student's answers cost MonPhy this month (micro-USD). */
export async function spentMicros(userId: string, now = new Date()): Promise<number> {
  const out = await db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: costKey(now) } }))
  return Number(out?.Item?.n ?? 0)
}

/** Add the real cost of one answer (after it finished). Never fails the request. */
export async function addCost(userId: string, micros: number, now = new Date()) {
  if (!(micros > 0)) return
  await db()
    .send(
      new UpdateCommand({
        TableName: env.usageTable,
        Key: { userId, sk: costKey(now) },
        UpdateExpression: 'ADD #n :c SET expiresAt = :exp',
        ExpressionAttributeNames: { '#n': 'n' },
        ExpressionAttributeValues: { ':c': micros, ':exp': expiry('animation', now) },
      }),
    )
    .catch(() => undefined)
}

/** Plan, what is used and when it resets: shown in the app. */
export async function getUsage(userId: string, now = new Date()): Promise<UsageSummary> {
  const [{ plan, until }, q, a, b, c] = await Promise.all([
    getPlan(userId, now),
    db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: meterKey('question', now) } })),
    db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: meterKey('animation', now) } })),
    db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: `b#${monthKey(now)}` } })),
    db().send(new GetCommand({ TableName: env.usageTable, Key: { userId, sk: costKey(now) } })),
  ])
  return {
    plan: plan.id,
    until,
    questions: { used: Number(q.Item?.n ?? 0), limit: plan.questionsPerDay, resetsAt: nextDayReset(now) },
    animations: { used: Number(a.Item?.n ?? 0), limit: plan.animationsPerMonth, resetsAt: nextMonthReset(now) },
    best: { used: Number(b.Item?.n ?? 0), limit: plan.bestPerMonth, resetsAt: nextMonthReset(now) },
    budget: plan.costCapUsd === null ? null : { used: Number(c.Item?.n ?? 0), limit: usdToMicros(plan.costCapUsd), resetsAt: nextMonthReset(now) },
  }
}
