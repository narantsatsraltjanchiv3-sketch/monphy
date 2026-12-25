/**
 * Counting MonPhy AI use (rows of userId + sk; DynamoDB on AWS, D1 on Cloudflare: see store/usageStore.ts).
 *
 *   { userId, sk: 'plan',          plan, until }        the student's paid plan (until = ISO time)
 *   { userId, sk: 'q#2026-12-05',  n, expiresAt }       questions asked that day (UB time, Pro/Max)
 *   { userId, sk: 'f#2026-12',     n, expiresAt }       questions asked that month (Free)
 * <month> below is a paid month on Pro/Max ('to-<its end time>', see paidMonth in plans.ts), else '2026-12':
 *   { userId, sk: 'a#<month>',     n, expiresAt }       animations made that month
 *   { userId, sk: 'b#<month>',     n, expiresAt }       Pro/Max questions answered by the best model that month
 *   { userId, sk: 'm#<month>',     n, expiresAt }       what this student's answers cost MonPhy that month (мөнгө, 1/100 ₮)
 *   { userId: '#global', sk: 'free#2026-12-05', n }     all free questions that day (budget guard)
 *
 * Counting is atomic: "add 1 only if still under the limit", so two requests at the same moment
 * can never go over. If Gemini then fails, the count is given back (refund).
 * Nothing here stores questions, answers or keys.
 */
import { env } from '../lib/env'
import { usageStore } from '../store/usageStore'
import { mntToMongo } from './pricing'
import { dayKey, isPlanId, monthKey, nextDayReset, nextMonthReset, paidMonth, PLANS, type Plan, type PlanId } from './plans'

export type Meter = 'question' | 'animation'
export type UsageSummary = {
  plan: PlanId
  until: string | null
  /** limit null: no question count (Pro/Max: only the monthly budget limits them) */
  questions: { used: number; limit: number | null; resetsAt: string; period: 'day' | 'month' }
  animations: { used: number; limit: number; resetsAt: string }
  /** Pro/Max: questions this month on the best model (after that: standard model). */
  best: { used: number; limit: number; resetsAt: string }
  /** Pro/Max AI budget this month, in мөнгө (1/100 ₮); null = no money budget. */
  budget: { used: number; limit: number; resetsAt: string } | null
}

const GLOBAL = '#global'
const DAY_S = 86_400

/** The month that budget, best-model questions and animations count in: the paid month, or the calendar month. */
const period = (now: Date, until?: string | null) => (until ? paidMonth(until, now) : { key: monthKey(now), resetsAt: nextMonthReset(now) })

const meterKey = (meter: Meter, now: Date, plan: Plan, until?: string | null) =>
  meter === 'animation' ? `a#${period(now, until).key}` : plan.questionPeriod === 'month' ? `f#${monthKey(now)}` : `q#${dayKey(now)}`
/** Counters delete themselves (DynamoDB TTL) a while after they stop mattering. */
const expiry = (meter: Meter, now: Date, plan?: Plan) =>
  Math.floor(now.getTime() / 1000) + (meter === 'animation' || plan?.questionPeriod === 'month' ? 40 : 3) * DAY_S

/** Pro/Max questions are still counted (for statistics) but never stopped by the count. */
const NO_LIMIT = 1_000_000_000
export const limitOf = (plan: Plan, meter: Meter) => (meter === 'question' ? (plan.questionsPerDay ?? NO_LIMIT) : plan.animationsPerMonth)

/** The student's current plan. An expired paid plan counts as free. */
export async function getPlan(userId: string, now = new Date()): Promise<{ plan: Plan; until: string | null }> {
  const item = await usageStore().get(userId, 'plan')
  if (item && isPlanId(item.plan) && item.plan !== 'free' && typeof item.until === 'string' && Date.parse(item.until) > now.getTime())
    return { plan: PLANS[item.plan], until: item.until }
  return { plan: PLANS.free, until: null }
}

/** Give a student a plan until a date (used by the admin script now, by payments later). */
export async function setPlan(userId: string, plan: PlanId, until: string | null, note?: string) {
  await usageStore().put(userId, 'plan', { plan, until, note, updatedAt: new Date().toISOString() })
}

const increment = (userId: string, sk: string, limit: number, expiresAt?: number) => usageStore().increment(userId, sk, limit, expiresAt)
const decrement = (userId: string, sk: string) => usageStore().decrement(userId, sk)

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
 * - limit:         used up for today / this month on Free (questions) or this month (animations)
 * - budget:        this month's AI budget (Pro 10 000₮, Max 20 000₮) is used up: Gemini is not called
 * - free_cap:      all free questions for today across MonPhy are used (protects the budget /
 *                  the free Gemini key's daily quota). Paid plans are not affected.
 */
export async function reserve(userId: string, plan: Plan, meter: Meter, now = new Date(), opts: { wantBest?: boolean; until?: string | null } = {}): Promise<ReserveResult> {
  const limit = limitOf(plan, meter)
  if (limit <= 0) return { ok: false, reason: 'plan_required' }
  if (plan.budgetMnt !== null && (await spentMongo(userId, now, opts.until)) >= mntToMongo(plan.budgetMnt))
    return { ok: false, reason: 'budget' }

  const sk = meterKey(meter, now, plan, opts.until)
  const used = await increment(userId, sk, limit, expiry(meter, now, plan))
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
    const sk2 = `b#${period(now, opts.until).key}`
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

const costKey = (now: Date, until?: string | null) => `m#${period(now, until).key}`

/** What this student's answers cost MonPhy this month (мөнгө, 1/100 ₮). */
export async function spentMongo(userId: string, now = new Date(), until?: string | null): Promise<number> {
  const item = await usageStore().get(userId, costKey(now, until))
  return Number(item?.n ?? 0)
}

/** Add the real cost of one answer in мөнгө (after it finished). Never fails the request. */
export async function addCost(userId: string, mongo: number, now = new Date(), until?: string | null) {
  if (!(mongo > 0)) return
  await usageStore().add(userId, costKey(now, until), mongo, expiry('animation', now))
}

/** Plan, what is used and when it resets: shown in the app. */
export async function getUsage(userId: string, now = new Date()): Promise<UsageSummary> {
  const { plan, until } = await getPlan(userId, now)
  const { key, resetsAt } = period(now, until)
  const [q, a, b, c] = await Promise.all([
    usageStore().get(userId, meterKey('question', now, plan, until)),
    usageStore().get(userId, `a#${key}`),
    usageStore().get(userId, `b#${key}`),
    usageStore().get(userId, costKey(now, until)),
  ])
  return {
    plan: plan.id,
    until,
    questions: {
      used: Number(q?.n ?? 0),
      limit: plan.questionsPerDay,
      resetsAt: plan.questionPeriod === 'month' ? nextMonthReset(now) : nextDayReset(now),
      period: plan.questionPeriod,
    },
    animations: { used: Number(a?.n ?? 0), limit: plan.animationsPerMonth, resetsAt },
    best: { used: Number(b?.n ?? 0), limit: plan.bestPerMonth, resetsAt },
    budget: plan.budgetMnt === null ? null : { used: Number(c?.n ?? 0), limit: mntToMongo(plan.budgetMnt), resetsAt },
  }
}
