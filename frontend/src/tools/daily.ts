import { DAILY, type DailyItem } from '../content/daily'

/** Days since 1970-01-01 in the student's own time zone (changes at local midnight). */
export function localDayNumber(date = new Date()): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

/** Today's tip or problem; `offset` lets the student look at the next ones. */
export function dailyItem(offset = 0, date = new Date(), items: DailyItem[] = DAILY): DailyItem {
  const n = items.length
  return items[(((localDayNumber(date) + offset) % n) + n) % n]
}
