import type { Formula, FormulaVariable } from './types'

type Lang = 'mn' | 'en'

/** LaTeX for the current language (English view uses English subscripts, e.g. F_f instead of F_үр). */
export const formulaTex = (f: Formula, lang: Lang) =>
  lang === 'en' && f.latexEn ? f.latexEn : f.latex
export const symbolTex = (v: FormulaVariable, lang: Lang) =>
  lang === 'en' && v.symbolEn ? v.symbolEn : v.symbol

/** "6.674e-11" → "6{,}674 \cdot 10^{-11}" (mn) / "6.674 \times 10^{-11}" (en) for KaTeX. */
export function constantTex(value: string, lang: Lang): string {
  const m = /^(-?\d+(?:\.\d+)?)(?:e([+-]?\d+))?$/i.exec(value.trim())
  if (!m) return value
  const mantissa = lang === 'mn' ? m[1].replace('.', '{,}') : m[1]
  return m[2]
    ? `${mantissa} ${lang === 'mn' ? '\\cdot' : '\\times'} 10^{${Number(m[2])}}`
    : mantissa
}

/**
 * For the big formula display: put equations that the library joins with ", \quad" or ",\;"
 * on separate lines (\begin{gathered}), so long multi-equation formulas fit on a phone.
 * Splits only at the top level (never inside braces).
 */
export function displayTex(latex: string): string {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < latex.length; i++) {
    const ch = latex[i]
    if (ch === '{') depth++
    else if (ch === '}') depth--
    else if (ch === ',' && depth === 0) {
      const m = /^,\s*(\\quad|\\;)\s*/.exec(latex.slice(i))
      if (m) {
        parts.push(latex.slice(start, i).trim())
        start = i + m[0].length
        i = start - 1
      }
    }
  }
  parts.push(latex.slice(start).trim())
  return parts.length > 1 ? `\\begin{gathered}${parts.join(' \\\\ ')}\\end{gathered}` : latex
}
