import type { Formula, FormulaVariable } from '../types'

/** English SI unit symbols → Mongolian school notation. */
const UNIT_MN: Record<string, string> = {
  m: 'м',
  s: 'с',
  kg: 'кг',
  g: 'г',
  N: 'Н',
  J: 'Дж',
  W: 'Вт',
  Pa: 'Па',
  K: 'К',
  mol: 'моль',
  A: 'А',
  V: 'В',
  Ω: 'Ом',
  C: 'Кл',
  T: 'Тл',
  Wb: 'Вб',
  H: 'Гн',
  F: 'Ф',
  Hz: 'Гц',
  rad: 'рад',
  eV: 'эВ',
  MeV: 'МэВ',
  '°C': '°C',
  dpt: 'дптр',
  u: 'а.м.н',
}

export function unitMn(en: string): string {
  if (en === '—') return '—'
  return en.replace(/°C|[A-Za-zΩ]+/g, (token) => {
    const mn = UNIT_MN[token]
    if (mn === undefined) throw new Error(`Unknown unit "${token}" in "${en}"`)
    return mn
  })
}

/** Variable: LaTeX symbol, meaning (mn, en), SI unit in English notation ('—' = no unit). */
export const v = (symbol: string, mn: string, en: string, unit = '—'): FormulaVariable => ({
  symbol,
  meaning: { mn, en },
  unit: { mn: unitMn(unit), en: unit },
})

type Def = {
  id: string
  name: [mn: string, en: string]
  latex: string
  vars: FormulaVariable[]
  usage: [mn: string, en: string]
  example: [mn: string, en: string]
  grades: number[]
}

export const formulas = (topicId: string, defs: Def[]): Formula[] =>
  defs.map((d) => ({
    id: `${topicId}-${d.id}`,
    topicId,
    name: { mn: d.name[0], en: d.name[1] },
    latex: d.latex,
    variables: d.vars,
    usage: { mn: d.usage[0], en: d.usage[1] },
    example: { mn: d.example[0], en: d.example[1] },
    grades: d.grades,
  }))

/** Use for LaTeX so backslashes stay as written. */
export const tex = String.raw
