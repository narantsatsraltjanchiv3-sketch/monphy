import katex from 'katex'
import { getFormula, getFormulas, getFormulaTopics, searchFormulas } from './formulaRepo'
import { FORMULA_TOPICS, FORMULAS } from './formulas'
import { unitMn } from './formulas/build'

const render = (latex: string) =>
  katex.renderToString(latex, { throwOnError: true, strict: 'error' })
const inlineMath = (text: string) => [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1])
const CYRILLIC = /[А-Яа-яӨөҮүЁё]/

describe('formula content', () => {
  test('the 9 required topics exist, in order', () => {
    expect(FORMULA_TOPICS.map((t) => t.id)).toEqual([
      'mechanics',
      'molecular',
      'electricity',
      'oscillations',
      'optics',
      'atomic',
      'hydrostatics',
      'statics',
      'relativity',
    ])
  })

  test.each(FORMULA_TOPICS.map((t) => t.id))('topic "%s" has at least 8 formulas', async (id) => {
    expect((await getFormulas(id)).length).toBeGreaterThanOrEqual(8)
  })

  test('ids are unique and start with the topic id', () => {
    const ids = FORMULAS.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const f of FORMULAS) expect(f.id.startsWith(`${f.topicId}-`)).toBe(true)
  })

  test.each(FORMULAS.map((f) => [f.id, f] as const))(
    '%s: every field in both languages',
    (_id, f) => {
      for (const text of [f.name, f.usage, f.example]) {
        expect(text.mn.trim()).not.toBe('')
        expect(text.en.trim()).not.toBe('')
        expect(text.mn).toMatch(CYRILLIC)
      }
      expect(f.variables.length).toBeGreaterThan(0)
      for (const v of f.variables) {
        expect(v.symbol.trim()).not.toBe('')
        expect(v.meaning.mn).toMatch(CYRILLIC)
        expect(v.meaning.en.trim()).not.toBe('')
        expect(v.unit.mn).toBeTruthy()
        expect(v.unit.en).toBeTruthy()
      }
      expect(f.grades.length).toBeGreaterThan(0)
      for (const g of f.grades) expect(g >= 6 && g <= 13).toBe(true)
    },
  )

  test.each(FORMULAS.map((f) => [f.id, f] as const))(
    '%s: all LaTeX renders with KaTeX (strict)',
    (_id, f) => {
      expect(() => render(f.latex)).not.toThrow()
      for (const v of f.variables) expect(() => render(v.symbol)).not.toThrow()
      const texts = [
        f.usage.mn,
        f.usage.en,
        f.example.mn,
        f.example.en,
        ...f.variables.flatMap((v) => [v.meaning.mn, v.meaning.en]),
      ]
      for (const text of texts) {
        expect((text.match(/\$/g) ?? []).length % 2, `unbalanced $ in: ${text}`).toBe(0)
        for (const m of inlineMath(text)) expect(() => render(m), m).not.toThrow()
      }
    },
  )

  test('units are translated to Mongolian notation', () => {
    expect(unitMn('m/s²')).toBe('м/с²')
    expect(unitMn('J/(kg·°C)')).toBe('Дж/(кг·°C)')
    expect(unitMn('N·m²/C²')).toBe('Н·м²/Кл²')
    expect(unitMn('Ω·m')).toBe('Ом·м')
    expect(() => unitMn('furlong')).toThrow()
  })
})

describe('formula data functions', () => {
  test('topics with counts', async () => {
    const topics = await getFormulaTopics()
    expect(topics).toHaveLength(9)
    expect(topics.reduce((n, t) => n + t.count, 0)).toBe(FORMULAS.length)
  })

  test('getFormulas filters by topic; getFormula finds by id', async () => {
    const optics = await getFormulas('optics')
    expect(optics.every((f) => f.topicId === 'optics')).toBe(true)
    expect((await getFormula('mechanics-newton-2'))?.latex).toBe('F = m a')
    expect(await getFormulas('nope')).toEqual([])
  })

  test('search by Mongolian, English and by the formula itself', async () => {
    expect((await searchFormulas('ньютон')).map((f) => f.id)).toContain('mechanics-newton-2')
    expect((await searchFormulas('pressure')).some((f) => f.topicId === 'hydrostatics')).toBe(true)
    expect((await searchFormulas('ohm')).map((f) => f.id)).toContain('electricity-ohm')
    expect((await searchFormulas('frac', 'optics')).every((f) => f.topicId === 'optics')).toBe(true)
    expect(await searchFormulas('  ')).toEqual([])
  })
})
