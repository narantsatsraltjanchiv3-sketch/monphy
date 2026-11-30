/**
 * Data access for Section 2 (formulas).
 * Screens use ONLY these functions. Today: local files in content/formulas/.
 * Later (Prompt 10): DynamoDB through the API, with no screen changes.
 */
import { FORMULA_TOPICS, FORMULAS } from './formulas'
import type { Formula, FormulaTopic } from './types'

export type TopicSummary = FormulaTopic & { count: number }

export async function getFormulaTopics(): Promise<TopicSummary[]> {
  return FORMULA_TOPICS.map((t) => ({
    ...t,
    count: FORMULAS.filter((f) => f.topicId === t.id).length,
  }))
}

export async function getFormulaTopic(topicId: string): Promise<FormulaTopic | undefined> {
  return FORMULA_TOPICS.find((t) => t.id === topicId)
}

/** Formulas in one topic (or all formulas when no topic is given). */
export async function getFormulas(topicId?: string): Promise<Formula[]> {
  return topicId ? FORMULAS.filter((f) => f.topicId === topicId) : FORMULAS
}

export async function getFormula(id: string): Promise<Formula | undefined> {
  return FORMULAS.find((f) => f.id === id)
}

export async function getFormulasByIds(ids: string[]): Promise<Formula[]> {
  return ids.map((id) => FORMULAS.find((f) => f.id === id)).filter((f): f is Formula => !!f)
}

const norm = (s: string) => s.toLocaleLowerCase().normalize('NFC')
const stripTex = (s: string) => s.replace(/\\[a-zA-Z]+/g, ' ').replace(/[{}$^_\\]/g, ' ')

/** Search names, variable meanings, usage and the formula itself, in both languages. */
export async function searchFormulas(query: string, topicId?: string): Promise<Formula[]> {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return FORMULAS.filter((f) => {
    if (topicId && f.topicId !== topicId) return false
    const hay = norm(
      [
        f.name.mn,
        f.name.en,
        f.usage.mn,
        f.usage.en,
        stripTex(f.latex),
        f.latex,
        ...f.variables.flatMap((v) => [v.meaning.mn, v.meaning.en]),
      ].join(' '),
    )
    return words.every((w) => hay.includes(w))
  })
}
