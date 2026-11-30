/** Text in both app languages. */
export type Localized = { mn: string; en: string }

export const GRADES = [6, 7, 8, 9, 10, 11, 12] as const
export type Grade = (typeof GRADES)[number]

export type Topic = {
  id: string // kebab-case, unique within a grade, used in file names
  grade: Grade
  name: Localized
}

export type ImageItem = {
  id: string // `${grade}-${topicId}-${nn}`, same as the file name without extension
  grade: Grade
  topicId: string
  title: Localized
  description: Localized
  src: string
  /** Optional responsive versions, e.g. "…-640.webp 640w, …-1280.webp 1280w". */
  srcSet?: string
  width: number
  height: number
  tags: string[]
}

export type GradeSummary = { grade: Grade; topicCount: number; imageCount: number }

export const isGrade = (n: number): n is Grade => (GRADES as readonly number[]).includes(n)

// ---------- Section 2: formulas ----------

export type FormulaVariable = {
  symbol: string // LaTeX
  meaning: Localized
  unit: Localized // SI unit, e.g. { mn: 'м/с', en: 'm/s' }; '—' if none
}

export type Formula = {
  id: string // `${topicId}-${slug}`
  topicId: string
  name: Localized
  latex: string // KaTeX
  variables: FormulaVariable[]
  usage: Localized // when to use it; may contain inline math in $…$
  example: Localized // tiny worked example; may contain inline math in $…$
  grades: number[] // grades that usually study it (13 = college)
}

export type FormulaTopic = {
  id: string
  name: Localized
  icon: string // short symbol shown on the topic card
}
