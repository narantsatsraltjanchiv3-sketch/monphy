/**
 * "Report a mistake" under an AI answer. The student chooses to send ONE question and its answer, so MonPhy can
 * improve the AI teacher. Saved WITHOUT the student's ID, name, email or photo, and deleted after 90 days.
 * A daily counter per student (which holds no text) stops floods. Read them with `npm run cf:reports`.
 */
import { ANSWER_STYLES } from '../ai/prompts'
import { isGrade, looksLikeGoogleApiKey } from '../lib/validate'
import { d1UsageStore, type D1Like } from '../store/d1'

export const REPORT_REASONS = ['wrong', 'unclear', 'language'] as const
export const REPORT_DAYS = 90
export const REPORTS_PER_DAY = 10
const REPORTS_PER_DAY_ALL = 500
export const MAX_REPORT_BYTES = 64 * 1024
const MAX_QUESTION = 4000
const MAX_ANSWER = 12_000

export type Report = { reason: string; grade: number; style: string; photo: boolean; question: string; answer: string }
const FIELDS = ['reason', 'grade', 'style', 'photo', 'question', 'answer']

export function parseReport(raw: string | null): { ok: true; value: Report } | { ok: false; message: string } {
  const bad = (message: string) => ({ ok: false as const, message })
  if (!raw) return bad('Body is missing or too large')
  if (looksLikeGoogleApiKey(raw)) return bad('Never send API keys to MonPhy')
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return bad('Body must be JSON')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return bad('Body must be an object')
  const o = data as Record<string, unknown>
  if (Object.keys(o).some((k) => !FIELDS.includes(k))) return bad('Unknown field')
  if (!(REPORT_REASONS as readonly unknown[]).includes(o.reason)) return bad('reason is not valid')
  if (typeof o.grade !== 'number' || !isGrade(o.grade)) return bad('grade is not valid')
  if (!(ANSWER_STYLES as readonly unknown[]).includes(o.style)) return bad('style is not valid')
  if (typeof o.photo !== 'boolean') return bad('photo must be true or false')
  if (typeof o.question !== 'string' || typeof o.answer !== 'string' || !o.answer.trim()) return bad('question and answer must be text')
  return {
    ok: true,
    value: { reason: o.reason as string, grade: o.grade, style: o.style as string, photo: o.photo, question: o.question.slice(0, MAX_QUESTION), answer: o.answer.slice(0, MAX_ANSWER) },
  }
}

/** false = this student (or everyone together) already sent enough today. */
export async function saveReport(db: D1Like, userId: string, r: Report, now = new Date()): Promise<boolean> {
  const day = now.toISOString().slice(0, 10)
  const seconds = Math.floor(now.getTime() / 1000)
  const counters = d1UsageStore(db)
  const counterEnds = seconds + 2 * 86_400
  if ((await counters.increment(userId, `report#${day}`, REPORTS_PER_DAY, counterEnds)) === null) return false
  if ((await counters.increment('#global', `report#${day}`, REPORTS_PER_DAY_ALL, counterEnds)) === null) return false
  await db
    .prepare('INSERT INTO reports (id, day, reason, grade, style, photo, question, answer, expires_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)')
    .bind(crypto.randomUUID(), day, r.reason, r.grade, r.style, r.photo ? 1 : 0, r.question, r.answer, seconds + REPORT_DAYS * 86_400)
    .run()
  return true
}

export async function deleteExpiredReports(db: D1Like, nowSeconds: number) {
  await db.prepare('DELETE FROM reports WHERE expires_at < ?1').bind(nowSeconds).run()
}
