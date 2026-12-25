/**
 * The student's MonPhy AI plan and how much of it is used (from the server).
 * Updated after every answer (the server sends the new numbers) and loaded on demand.
 */
import { useEffect, useSyncExternalStore } from 'react'
import { apiEnabled, apiRequest, onTokenProviderChange } from './api'

export type PlanId = 'free' | 'pro' | 'max'
export type Usage = {
  plan: PlanId
  until: string | null
  /** period: 'month' on the free plan (resets on the 1st, 00:00 UB), 'day' on Pro/Max. */
  /** limit null = no question count (Pro/Max: only the monthly budget). */
  questions: { used: number; limit: number | null; resetsAt: string; period?: 'day' | 'month' }
  animations: { used: number; limit: number; resetsAt: string }
  /** Pro/Max: questions this month on the newest model (then the standard model). */
  best?: { used: number; limit: number; resetsAt: string }
  /** Pro/Max monthly AI budget (мөнгө, 1/100 ₮); null/absent = none. Shown only as a percentage. */
  budget?: { used: number; limit: number; resetsAt: string } | null
}

/** Same numbers as backend/src/ai/plans.ts (shown on the Plans screen). */
export const PLANS: {
  id: PlanId
  /** Monthly price in tugrik. */
  priceMnt: number
  /** null = no question count (Pro/Max) */
  questionsPerDay: number | null
  /** questionsPerDay counts per day, or per month on the free plan */
  questionPeriod: 'day' | 'month'
  animationsPerMonth: number
  bestPerMonth: number
}[] = [
  {
    id: 'free',
    priceMnt: 0,
    questionsPerDay: 10,
    questionPeriod: 'month',
    animationsPerMonth: 0,
    bestPerMonth: 0,
  },
  {
    id: 'pro',
    priceMnt: 15_000,
    questionsPerDay: null,
    questionPeriod: 'day',
    animationsPerMonth: 30,
    bestPerMonth: 200,
  },
  {
    id: 'max',
    priceMnt: 30_000,
    questionsPerDay: null,
    questionPeriod: 'day',
    animationsPerMonth: 100,
    bestPerMonth: 400,
  },
]

const isMeter = (x: unknown, limitMayBeNull = false): x is Usage['questions'] =>
  !!x &&
  typeof (x as Usage['questions']).used === 'number' &&
  (typeof (x as Usage['questions']).limit === 'number' ||
    (limitMayBeNull && (x as Usage['questions']).limit === null)) &&
  typeof (x as Usage['questions']).resetsAt === 'string'

export const isUsage = (x: unknown): x is Usage => {
  const u = x as Usage
  return (
    !!u &&
    (u.plan === 'free' || u.plan === 'pro' || u.plan === 'max') &&
    isMeter(u.questions, true) &&
    isMeter(u.animations)
  )
}

let current: Usage | null = null
let loading: Promise<void> | null = null
const listeners = new Set<() => void>()

export function setUsage(u: Usage | null) {
  current = u
  listeners.forEach((l) => l())
}

/** Ask the server for fresh numbers (quietly does nothing if it can't). */
export function refreshUsage(): Promise<void> {
  if (!apiEnabled()) return Promise.resolve()
  loading ??= apiRequest<unknown>('/usage')
    .then((u) => {
      if (isUsage(u)) setUsage(u)
    })
    .catch(() => undefined)
    .finally(() => {
      loading = null
    })
  return loading
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

// A screen may ask before sign-in is ready (right after a page reload): try again when it is
onTokenProviderChange(() => {
  if (listeners.size === 0 || current) return
  // wait for an attempt that started without a token, then ask again
  void (loading ?? Promise.resolve()).then(() => (current ? undefined : refreshUsage()))
})

/** Current usage (null until known). Loads it once when first used. */
export function useUsage(enabled = true): Usage | null {
  const usage = useSyncExternalStore(subscribe, () => current)
  useEffect(() => {
    if (enabled && !current) void refreshUsage()
  }, [enabled])
  return usage
}

/** Share of this month's money limit used, 0–100 (null when the plan has none). */
export const budgetPercent = (u: Usage) =>
  u.budget && u.budget.limit > 0
    ? Math.min(100, Math.round((u.budget.used / u.budget.limit) * 100))
    : null
export const budgetUsedUp = (u: Usage) => !!u.budget && u.budget.used >= u.budget.limit

/** Free plan: questions count per month. */
export const isMonthly = (u: Usage) => u.questions.period === 'month'
/** Pro/Max: no question count. */
export const hasQuestionLimit = (u: Usage) => u.questions.limit !== null
export const questionsLeft = (u: Usage) =>
  u.questions.limit === null ? Infinity : Math.max(0, u.questions.limit - u.questions.used)
export const animationsLeft = (u: Usage) => Math.max(0, u.animations.limit - u.animations.used)
