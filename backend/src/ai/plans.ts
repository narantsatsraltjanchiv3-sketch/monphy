/**
 * MonPhy AI plans. Prices are monthly. Limits were chosen so that even a student who uses every
 * question every day costs less than the plan price (see docs/decisions/0016-monphy-ai-plans.md).
 *
 * - Questions (chat answers and diagrams): Free has 10 a WEEK (Monday 00:00 UB). Pro / Max have no question
 *   count (questionsPerDay: null): their monthly money budget below is the only limit, so they can't cost more than it.
 * - Free plan: every question uses the standard (cheaper) model.
 * - Pro / Max: questions use the BEST model (newest Flash, better Mongolian) up to `bestPerMonth`,
 *   then the standard model, so one heavy user can't cost much more than the plan price.
 * - Animations (Pro / Max only) always use the best model and count per MONTH.
 * - Monthly AI budget: Pro and Max stop for the month when their answers have cost MonPhy `budgetMnt`
 *   tugrik (real Gemini cost from Google's token counts, converted with env.mntPerUsd). The rest of the price
 *   is MonPhy's margin. Free has no money budget (it is kept small by 10 cheap questions a week).
 *   Budgets reset on the 1st of each month (Ulaanbaatar time).
 * - Students who connect their own Gemini key are not counted at all (that path never reaches us).
 */
export type PlanId = 'free' | 'pro' | 'max'
/** questionsPerDay = questions per `questionPeriod` (a day, or a week on Free); null = no question count. */
export type Plan = { id: PlanId; priceMnt: number; questionsPerDay: number | null; questionPeriod: 'day' | 'week'; animationsPerMonth: number; bestPerMonth: number; budgetMnt: number | null }

export const PLANS: Record<PlanId, Plan> = {
  free: { id: 'free', priceMnt: 0, questionsPerDay: 10, questionPeriod: 'week', animationsPerMonth: 0, bestPerMonth: 0, budgetMnt: null },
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

/** Monday of this week in Ulaanbaatar time, "2026-12-21" (weeks start on Monday). */
export function weekKey(now: Date): string {
  const local = new Date(now.getTime() + UB_OFFSET_MS)
  const back = (local.getUTCDay() + 6) % 7 // days since Monday
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() - back)).toISOString().slice(0, 10)
}

/** When this week's question counter resets (next Monday, UB midnight), as an ISO time. */
export function nextWeekReset(now: Date): string {
  const monday = Date.parse(`${weekKey(now)}T00:00:00Z`)
  return new Date(monday + 7 * 86_400_000 - UB_OFFSET_MS).toISOString()
}

/** When this month's animation counter resets (1st of next month, UB midnight). */
export function nextMonthReset(now: Date): string {
  const local = new Date(now.getTime() + UB_OFFSET_MS)
  const next = Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 1)
  return new Date(next - UB_OFFSET_MS).toISOString()
}
