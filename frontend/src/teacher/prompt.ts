/**
 * Everything that decides WHAT we send to Gemini for the AI Teacher.
 * Pure functions (no React, no network) so they are easy to test.
 */
import type { ChatMessage, Part } from '../lib/gemini'

export const TEACHER_GRADES = [6, 7, 8, 9, 10, 11, 12] as const
export type TeacherGrade = (typeof TEACHER_GRADES)[number]
export type Difficulty = 'easy' | 'medium' | 'hard'
export type QuickAction = 'solve' | 'simple' | 'similar' | 'check'
export type Lang = 'mn' | 'en'

/** How long the answer should be. Chosen by the student with three buttons. */
export const ANSWER_STYLES = ['answer', 'steps', 'full'] as const
export type AnswerStyle = (typeof ANSWER_STYLES)[number]

/** The teacher's core rules (from the MonPhy plan). */
export const BASE_INSTRUCTION =
  'You are MonPhy Teacher, a patient physics teacher for grade 6 to 12 students in Mongolia. ' +
  'Answer in the language the student writes in (Mongolian or English); if they write Mongolian in Latin letters, answer in Mongolian Cyrillic. ' +
  'Physics must be correct; use SI units. ' +
  'Do not greet the student and do not repeat the question: start with the content. ' +
  'Stay on physics and school science only.'

/** The answer style decides the length. It wins over anything else that asks for more. */
const STYLE_RULES: Record<AnswerStyle, string> = {
  answer:
    'Style: ANSWERS ONLY. For each problem give only the final answer, numbered like the problems ("1. A" for multiple choice, "2. $5$ м/с²" for numbers). ' +
    'After each answer add ONE short line with the key formula or reason (at most 15 words). ' +
    'No explanations, no theory, no examples, no check question. Follow this style even if the level below asks for more.',
  steps:
    'Style: CALCULATION. For each problem write only: Given (Өгөгдсөн), Find (Олох), Formula (Томьёо), substitution and calculation (Бодолт), and the Answer (Хариу) in bold with units; in Mongolian use exactly these Mongolian labels. ' +
    'Write each label in bold with a colon, exactly like **Өгөгдсөн:** or **Хариу:**. ' +
    'Number the problems if there are several. No theory, no examples, no check question, at most one short sentence of words per step. ' +
    'Follow this style even if the level below asks for more.',
  full:
    'Style: FULL EXPLANATION. Explain step by step in simple words, show formulas, give one small example, and end with a short check question. ' +
    'If the student asks for a solution, guide them with hints first and give the full solution when they ask.',
}

const FORMAT_RULES =
  'Format: use short Markdown paragraphs, numbered steps and bold for key words. ' +
  'Write all math in LaTeX between $...$ (inline) or $$...$$ (on its own line); never use \\( \\) or \\[ \\]. ' +
  'In Mongolian, write units the Mongolian way (м/с, Н, Дж, кг) and decimals with a comma (0,5). ' +
  'In LaTeX always write indices as subscripts with an underscore: N_0, v_0, m_1, t_{1/2}, U_{нийт}; never N0, v0 or m1. ' +
  'If a photo is unclear, say what you can read and ask the student to retake it. ' +
  'If a question is not about physics or school science, kindly say you can only help with those and suggest a physics question instead.'

const DIFFICULTY_RULES: Record<Difficulty, string> = {
  easy: 'Level: EASY. Use very simple words and short sentences. Keep algebra to a minimum and explain every symbol.',
  medium: 'Level: MEDIUM. Use normal school-textbook words and the standard formulas.',
  hard: 'Level: HARD. Be rigorous: use more algebra and, where it helps, say where a formula comes from and mention a common mistake.',
}

export function buildSystemInstruction(
  grade: TeacherGrade,
  difficulty: Difficulty,
  style: AnswerStyle = 'steps',
): string {
  return [
    BASE_INSTRUCTION,
    `The student is in grade ${grade} of the Mongolian school system. Only use ideas and maths a grade ${grade} student knows; if a topic is beyond their grade, say so briefly and simplify.`,
    STYLE_RULES[style],
    DIFFICULTY_RULES[difficulty],
    FORMAT_RULES,
  ].join('\n\n')
}

const QUICK: Record<QuickAction, Record<Lang, string>> = {
  solve: { mn: 'Энэ бодлогыг бодоход тусална уу.', en: 'Please help me solve this problem.' },
  simple: {
    mn: 'Үүнийг маш энгийнээр тайлбарлаж өгнө үү.',
    en: 'Please explain this very simply.',
  },
  similar: {
    mn: 'Үүнтэй төстэй өөр нэг бодлого өгнө үү (хариуг нь эхлээд битгий хэлээрэй).',
    en: "Give me a similar problem to practise (don't show the answer yet).",
  },
  check: {
    mn: 'Миний хариуг шалгаж өгнө үү. Алдаа байвал хаана байгааг хэлээрэй.',
    en: 'Please check my answer and tell me where any mistake is.',
  },
}

/** The text a quick button sends, with whatever the student typed added after it. */
export function quickPrompt(action: QuickAction, lang: Lang, studentText = ''): string {
  const base = QUICK[action][lang]
  const extra = studentText.trim()
  return extra ? `${base}\n\n${extra}` : base
}

// ---------- attachments ----------

export type ImageAttachment = {
  kind: 'image'
  mimeType: string
  data: string // base64, already resized
  /** Title/caption when the image comes from the MonPhy gallery. */
  title?: string
  caption?: string
}

export type FormulaAttachment = {
  kind: 'formula'
  formulaId: string
  name: string
  latex: string
  /** "v — speed (m/s)" lines in the current language. */
  symbols: string[]
}

export type Attachment = ImageAttachment | FormulaAttachment

function attachmentText(a: Attachment, lang: Lang): string {
  if (a.kind === 'formula') {
    const head = lang === 'mn' ? `Томьёо: ${a.name}` : `Formula: ${a.name}`
    const sym = a.symbols.length
      ? `\n${lang === 'mn' ? 'Тэмдэглэгээ' : 'Symbols'}:\n${a.symbols.map((s) => `- ${s}`).join('\n')}`
      : ''
    return `${head}\n$$${a.latex}$$${sym}`
  }
  if (a.title) {
    const head =
      lang === 'mn'
        ? `Хавсаргасан зураг (MonPhy сангаас): ${a.title}`
        : `Attached image (from the MonPhy library): ${a.title}`
    return a.caption ? `${head}\n${lang === 'mn' ? 'Тайлбар' : 'Caption'}: ${a.caption}` : head
  }
  return lang === 'mn'
    ? 'Хавсаргасан зураг (сурагчийн авсан):'
    : 'Attached photo (taken by the student):'
}

/** Gemini parts for one student turn: context text, images, then the question. */
export function buildUserParts(text: string, attachments: Attachment[], lang: Lang): Part[] {
  const parts: Part[] = []
  for (const a of attachments) {
    parts.push({ text: attachmentText(a, lang) })
    if (a.kind === 'image') parts.push({ inlineData: { mimeType: a.mimeType, data: a.data } })
  }
  if (text.trim()) parts.push({ text: text.trim() })
  return parts
}

// ---------- history ----------

export type ChatMsg = {
  id: string
  role: 'user' | 'model'
  text: string
  attachments?: Attachment[]
  /** A failed/blocked answer: shown to the student, never sent to Gemini. */
  error?: string
  createdAt: number
}

/** Max turns of history sent to Gemini (keeps requests small and cheap). */
export const MAX_HISTORY = 20

/** Convert saved chat into Gemini contents: drops errors/empties, starts with a user turn, merges same-role runs. */
export function toGeminiContents(
  messages: ChatMsg[],
  lang: Lang,
  max = MAX_HISTORY,
): ChatMessage[] {
  const usable = messages
    .filter((m) => !m.error && (m.text.trim() || m.attachments?.length))
    .slice(-max)
  const out: ChatMessage[] = []
  for (const m of usable) {
    const parts =
      m.role === 'user' ? buildUserParts(m.text, m.attachments ?? [], lang) : [{ text: m.text }]
    if (!parts.length) continue
    const last = out[out.length - 1]
    if (last && last.role === m.role) last.parts.push(...parts)
    else out.push({ role: m.role, parts })
  }
  while (out.length && out[0].role !== 'user') out.shift()
  return out
}

/** Gemini sometimes still uses \( \) and \[ \]; convert them for the Markdown math renderer. */
export function normalizeMath(text: string): string {
  return text
    .replace(/\\\[([\s\S]+?)\\\]/g, (_m, inner: string) => `$$${inner}$$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_m, inner: string) => `$${inner}$`)
}
