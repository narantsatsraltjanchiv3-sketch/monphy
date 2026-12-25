/**
 * MonPhy AI plans. Prices are monthly. Limits were chosen so that even a student who uses every
 * question every day costs less than the plan price (see docs/decisions/0016-monphy-ai-plans.md).
 *
 * - Questions (chat answers and diagrams): Free has 10 a MONTH (resets on the 1st, 00:00 UB). Pro / Max have no question
 *   count (questionsPerDay: null): their monthly money budget below is the only limit, so they can't cost more than it.
 * - Free plan: every question uses the standard (cheaper) model.
 * - Pro / Max: questions use the BEST model (newest Flash, better Mongolian) up to `bestPerMonth`,
 *   then the standard model, so one heavy user can't cost much more than the plan price.
 * - Animations (Pro / Max only) always use the best model and count per MONTH.
 * - Monthly AI budget: Pro and Max stop for the month when their answers have cost MonPhy `budgetMnt`
 *   tugrik (real Gemini cost from Google's token counts, converted with env.mntPerUsd). The rest of the price
 *   is MonPhy's margin. Free has no money budget (it is kept small by 10 cheap questions a month).
 *   A paid plan's month (budget, best-model questions, animations) starts when the student pays and lasts
 *   PLAN_MONTH_DAYS, so one payment never gives two budgets (see paidMonth). Free resets on the 1st, UB time.
 * - Students who connect their own Gemini key are not counted at all (that path never reaches us).
 */
export type PlanId = 'free' | 'pro' | 'max'
/** questionsPerDay = questions per `questionPeriod` (a day, or a month on Free); null = no question count. */
export type Plan = { id: PlanId; priceMnt: number; questionsPerDay: number | null; questionPeriod: 'day' | 'month'; animationsPerMonth: number; bestPerMonth: number; budgetMnt: number | null }

export const PLANS: Record<PlanId, Plan> = {
  free: { id: 'free', priceMnt: 0, questionsPerDay: 10, questionPeriod: 'month', animationsPerMonth: 0, bestPerMonth: 0, budgetMnt: null },
  pro: { id: 'pro', priceMnt: 15_000, questionsPerDay: null, questionPeriod: 'day', animationsPerMonth: 30, bestPerMonth: 200, budgetMnt: 10_000 },
  max: { id: 'max', priceMnt: 30_000, questionsPerDay: null, questionPeriod: 'day', animationsPerMonth: 100, bestPerMonth: 400, budgetMnt: 20_000 },
}

export const isPlanId = (x: unknown): x is PlanId => x === 'free' || x === 'pro' || x === 'max'

/** Mongolia is UTC+8 all year (no daylight saving). Counters reset at local midnight. */
const UB_OFFSET_MS = 8 * 3600_000

/** "2026-12-05" in Ulaanbaatar time. */
export const dayKey = (now: Date) => new Date(now.getTime() + UB_OFFSET_MS).toISOString().slice(0, 10)
/** "2026-12" in Ulaanbaatar time. */
export const monthKey = (now: Date) => dayKey(now).slice(0, 7)

/** When today's question counter resets (next UB midnight), as an ISO time. */
export function nextDayReset(now: Date): string {
  const local = new Date(now.getTime() + UB_OFFSET_MS)
  const next = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + 1)
  return new Date(next - UB_OFFSET_MS).toISOString()
}

/** Length of one paid month. The admin scripts sell plans in steps of this many days. */
export const PLAN_MONTH_DAYS = 31

/**
 * The paid month `now` is in, counted back from the plan's end: a 3-month plan has 3 paid months, each with its own budget.
 * `key` names its counters (its end time, so a new payment always starts new counters); `resetsAt` is when it ends.
 */
export function paidMonth(until: string, now: Date): { key: string; resetsAt: string } {
  const ms = PLAN_MONTH_DAYS * 86_400_000
  const end = Date.parse(until)
  const resetsAt = new Date(end - Math.max(0, Math.ceil((end - now.getTime()) / ms) - 1) * ms).toISOString()
  return { key: `to-${resetsAt}`, resetsAt }
}

/** When this month's counters reset (1st of next month, UB midnight). */
export function nextMonthReset(now: Date): string {
  const local = new Date(now.getTime() + UB_OFFSET_MS)
  const next = Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 1)
  return new Date(next - UB_OFFSET_MS).toISOString()
}
