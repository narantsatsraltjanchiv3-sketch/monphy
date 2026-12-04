/**
 * Data access for Section 2 (formulas).
 * Screens use ONLY these functions. Today: local files in content/formulas/.
 * Later (Prompt 10): DynamoDB through the API, with no screen changes.
 */
import { apiWithFallback } from '../lib/api'
import { CONSTANTS, FORMULA_TOPICS, FORMULAS } from './formulas'
import type { Formula, FormulaConstant, FormulaTopic } from './types'

type FormulaData = { topics: FormulaTopic[]; formulas: Formula[] }
const LOCAL: FormulaData = { topics: FORMULA_TOPICS, formulas: FORMULAS }
const isFormulaData = (x: unknown): x is FormulaData =>
  !!x &&
  Array.isArray((x as FormulaData).topics) &&
  Array.isArray((x as FormulaData).formulas) &&
  (x as FormulaData).formulas.length > 0

/** GET /formulas when the API is configured; built-in data otherwise or on any failure. */
const data = apiWithFallback('/formulas', LOCAL, isFormulaData)
export const resetFormulaCache = () => data.reset()

export type TopicSummary = FormulaTopic & { count: number }

export async function getFormulaTopics(): Promise<TopicSummary[]> {
  const { topics: FORMULA_TOPICS, formulas: FORMULAS } = await data()
  return FORMULA_TOPICS.map((t) => ({
    ...t,
    count: FORMULAS.filter((f) => f.topicId === t.id).length,
  }))
}

export async function getFormulaTopic(topicId: string): Promise<FormulaTopic | undefined> {
  const { topics: FORMULA_TOPICS } = await data()
  return FORMULA_TOPICS.find((t) => t.id === topicId)
}

/** Formulas in one topic (or all formulas when no topic is given). */
export async function getFormulas(topicId?: string): Promise<Formula[]> {
  const { formulas: FORMULAS } = await data()
  return topicId ? FORMULAS.filter((f) => f.topicId === topicId) : FORMULAS
}

export async function getFormula(id: string): Promise<Formula | undefined> {
  const { formulas: FORMULAS } = await data()
  return FORMULAS.find((f) => f.id === id)
}

export async function getFormulasByIds(ids: string[]): Promise<Formula[]> {
  const { formulas: FORMULAS } = await data()
  return ids.map((id) => FORMULAS.find((f) => f.id === id)).filter((f): f is Formula => !!f)
}

const norm = (s: string) => s.toLocaleLowerCase().normalize('NFC')
const stripTex = (s: string) => s.replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}$^_\\]/g, ' ')

/** Search names, variable meanings, usage and the formula itself, in both languages. */
export async function searchFormulas(query: string, topicId?: string): Promise<Formula[]> {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  const { formulas: FORMULAS } = await data()
  return FORMULAS.filter((f) => {
    if (topicId && f.topicId !== topicId) return false
    const hay = norm(
      [
        f.name.mn,
        f.name.en,
        f.usage?.mn ?? '',
        f.usage?.en ?? '',
        stripTex(f.latex),
        f.latex,
        f.latexEn ?? '',
        ...f.variables.flatMap((v) => [v.meaning.mn, v.meaning.en]),
      ].join(' '),
    )
    return words.every((w) => hay.includes(w))
  })
}

/** Physical constants (from the formula library). */
export async function getConstants(): Promise<FormulaConstant[]> {
  return CONSTANTS
}
