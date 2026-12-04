/**
 * What the app may ask MonPhy AI. Strict: unknown fields, wrong types and oversized input are
 * rejected. Only these three kinds exist, so MonPhy's key can't be used for anything else.
 *
 *   { kind: 'chat', grade, difficulty, style?, contents }  AI Teacher conversation (counts 1 question)
 *   { kind: 'diagram', lang, topic }                 SVG diagram               (counts 1 question)
 *   { kind: 'animation', lang, topic }               HTML animation            (counts 1 animation)
 */
import { looksLikeGoogleApiKey } from '../lib/validate'
import type { Content, Part } from './gemini'
import { ANSWER_STYLES, TEACHER_GRADES, type AnswerStyle, type Difficulty, type Lang, type TeacherGrade } from './prompts'

export type AiRequest =
  | { kind: 'chat'; grade: TeacherGrade; difficulty: Difficulty; style: AnswerStyle; contents: Content[] }
  | { kind: 'diagram' | 'animation'; lang: Lang; topic: string }

export const MAX_BODY_BYTES = 5 * 1024 * 1024
export const MAX_TURNS = 24
export const MAX_PARTS_PER_TURN = 12
export const MAX_TEXT_CHARS = 8000
export const MAX_TOTAL_TEXT_CHARS = 24000
/** Photos are resized by the app; ~1 MB each as base64. */
export const MAX_IMAGE_CHARS = 1_400_000
/** Older photos in the conversation are not sent again (they cost tokens every turn). */
export const MAX_IMAGES = 3
export const MAX_TOPIC_CHARS = 500

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/

type Result = { ok: true; value: AiRequest } | { ok: false; message: string }
const fail = (message: string): Result => ({ ok: false, message })
const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x)
const onlyKeys = (o: Record<string, unknown>, keys: string[]) => Object.keys(o).find((k) => !keys.includes(k))

function parseContents(raw: unknown): Content[] | string {
  if (!Array.isArray(raw) || raw.length < 1 || raw.length > MAX_TURNS) return 'contents must be 1 to 24 turns'
  let totalText = 0
  const out: Content[] = []
  for (const turn of raw) {
    if (!isObj(turn) || onlyKeys(turn, ['role', 'parts'])) return 'bad turn'
    if (turn.role !== 'user' && turn.role !== 'model') return 'bad role'
    if (!Array.isArray(turn.parts) || turn.parts.length < 1 || turn.parts.length > MAX_PARTS_PER_TURN) return 'bad parts'
    const parts: Part[] = []
    for (const p of turn.parts) {
      if (!isObj(p)) return 'bad part'
      if ('text' in p) {
        if (onlyKeys(p, ['text']) || typeof p.text !== 'string' || p.text.length > MAX_TEXT_CHARS) return 'text too long'
        if (looksLikeGoogleApiKey(p.text)) return 'Never send API keys to MonPhy'
        totalText += p.text.length
        parts.push({ text: p.text })
      } else if ('inlineData' in p) {
        const d = p.inlineData
        if (onlyKeys(p, ['inlineData']) || !isObj(d) || onlyKeys(d, ['mimeType', 'data'])) return 'bad image'
        if (turn.role !== 'user') return 'images only from the student'
        if (typeof d.mimeType !== 'string' || !IMAGE_TYPES.has(d.mimeType)) return 'image type not allowed'
        if (typeof d.data !== 'string' || d.data.length > MAX_IMAGE_CHARS || !BASE64.test(d.data)) return 'image too large'
        parts.push({ inlineData: { mimeType: d.mimeType, data: d.data } })
      } else return 'bad part'
    }
    out.push({ role: turn.role, parts })
  }
  if (totalText > MAX_TOTAL_TEXT_CHARS) return 'conversation too long'
  if (out[out.length - 1].role !== 'user') return 'last turn must be the student'

  // Keep only the newest photos; older ones become a short note
  let images = 0
  for (let i = out.length - 1; i >= 0; i--)
    out[i].parts = out[i].parts.map((p) => ('inlineData' in p ? (++images > MAX_IMAGES ? { text: '[photo]' } : p) : p))
  return out
}

export function parseAiRequest(raw: string | undefined): Result {
  if (!raw) return fail('Body is required')
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return fail('Body too large')
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return fail('Body must be JSON')
  }
  if (!isObj(data)) return fail('Body must be an object')

  if (data.kind === 'chat') {
    if (onlyKeys(data, ['kind', 'grade', 'difficulty', 'style', 'contents'])) return fail('Unknown field')
    const style = data.style ?? 'steps'
    if (!ANSWER_STYLES.includes(style as AnswerStyle)) return fail('bad style')
    if (!TEACHER_GRADES.includes(data.grade as TeacherGrade)) return fail('grade must be 6 to 12')
    if (data.difficulty !== 'easy' && data.difficulty !== 'medium' && data.difficulty !== 'hard') return fail('bad difficulty')
    const contents = parseContents(data.contents)
    if (typeof contents === 'string') return fail(contents)
    return { ok: true, value: { kind: 'chat', grade: data.grade as TeacherGrade, difficulty: data.difficulty, style: style as AnswerStyle, contents } }
  }

  if (data.kind === 'diagram' || data.kind === 'animation') {
    if (onlyKeys(data, ['kind', 'lang', 'topic'])) return fail('Unknown field')
    if (data.lang !== 'mn' && data.lang !== 'en') return fail('lang must be mn or en')
    if (typeof data.topic !== 'string' || !data.topic.trim() || data.topic.length > MAX_TOPIC_CHARS) return fail('topic must be 1 to 500 characters')
    if (looksLikeGoogleApiKey(data.topic)) return fail('Never send API keys to MonPhy')
    return { ok: true, value: { kind: data.kind, lang: data.lang, topic: data.topic.trim() } }
  }

  return fail('kind must be chat, diagram or animation')
}
