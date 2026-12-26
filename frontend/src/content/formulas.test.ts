import katex from 'katex'
import {
  getConstants,
  getFormula,
  getFormulas,
  getFormulaTopics,
  searchFormulas,
} from './formulaRepo'
import { CONSTANTS, FORMULA_TOPICS, FORMULAS } from './formulas'
import { unitMn } from './formulas/build'
import { constantTex, displayTex } from './formulaText'

const render = (latex: string) =>
  katex.renderToString(latex, { throwOnError: true, strict: 'ignore' })
const inlineMath = (text: string) => [...text.matchAll(/\$([^$]+)\$/g)].map((m) => m[1])
const CYRILLIC = /[А-Яа-яӨөҮүЁё]/

describe('formula library (generated from docs/formulas/*.json)', () => {
  test('vectors + the 12 categories from the JSON, in order, each with a description', () => {
    expect(FORMULA_TOPICS.map((t) => t.id)).toEqual([
      'vectors',
      'kinematics',
      'dynamics',
      'statics-rotation',
      'work-energy',
      'fluids',
      'thermodynamics',
      'waves',
      'electromagnetism',
      'optics',
      'relativity',
      'quantum',
      'astrophysics',
    ])
    for (const t of FORMULA_TOPICS) {
      expect(t.name.mn).toMatch(CYRILLIC)
      expect(t.name.en).not.toMatch(CYRILLIC)
      expect(t.description?.mn).toMatch(CYRILLIC)
      expect(t.description?.en).toBeTruthy()
    }
  })

  test('93 Mongolian + 3 English-only + 169 standard additions = 265 formulas', async () => {
    expect(FORMULAS).toHaveLength(265)
    for (const id of ['thermodynamics-entropy', 'waves-decibels', 'optics-malus'])
      expect(await getFormula(id)).toBeTruthy()
    for (const id of [
      'dynamics-newton-3',
      'thermodynamics-boyle',
      'electromagnetism-resistors-series',
      'optics-reflection',
      'quantum-rydberg',
      'astrophysics-parallax',
    ])
      expect(await getFormula(id), id).toBeTruthy()
    for (const t of FORMULA_TOPICS)
      expect((await getFormulas(t.id)).length).toBeGreaterThanOrEqual(8)
  })

  test('speeds, energies, resistances and physical constants always have a unit', () => {
    const missing = FORMULAS.flatMap((f) =>
      f.variables
        .filter(
          (v) =>
            (v.unit.mn === '—' || v.unit.en === '—') &&
            /speed|velocity|constant|reactance|resistance|momentum|energy|amount of|charge density|field$/i.test(
              v.meaning.en,
            ),
        )
        .map((v) => `${f.id}: ${v.symbol}`),
    )
    expect(missing).toEqual([])
  })

  test('the English view uses the same letter in the formula and in its list', () => {
    const work = FORMULAS.find((f) => f.id === 'vectors-work-dot')!
    expect(work.latexEn).toMatch(/^W = /)
    expect(work.variables[0]).toMatchObject({ symbol: 'A', symbolEn: 'W' })
  })

  test('ids are unique, start with the topic id and are URL/API-safe', () => {
    const ids = FORMULAS.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const f of FORMULAS) {
      expect(f.id.startsWith(`${f.topicId}-`)).toBe(true)
      expect(f.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })

  test.each(FORMULAS.map((f) => [f.id, f] as const))(
    '%s: names, variables and units in both languages',
    (_id, f) => {
      expect(f.name.mn).toMatch(CYRILLIC)
      expect(f.name.en.trim()).not.toBe('')
      expect(f.name.en).not.toMatch(CYRILLIC)
      expect(f.variables.length).toBeGreaterThan(0)
      for (const v of f.variables) {
        expect(v.meaning.mn.trim()).not.toBe('')
        expect(v.meaning.en.trim()).not.toBe('')
        expect(v.meaning.en).not.toMatch(CYRILLIC)
        expect(v.unit.mn).toBeTruthy()
        expect(v.unit.en).not.toMatch(CYRILLIC)
      }
      for (const extra of [f.usage, f.example]) {
        if (!extra) continue
        expect(extra.mn).toMatch(CYRILLIC)
        expect(extra.en.trim()).not.toBe('')
      }
      for (const g of f.grades ?? []) expect(g >= 6 && g <= 13).toBe(true)
    },
  )

  test.each(FORMULAS.map((f) => [f.id, f] as const))(
    '%s: every formula and symbol renders with KaTeX, in both languages',
    (_id, f) => {
      expect(() => render(f.latex)).not.toThrow()
      expect(() =>
        katex.renderToString(displayTex(f.latex), {
          throwOnError: true,
          strict: 'ignore',
          displayMode: true,
        }),
      ).not.toThrow()
      if (f.latexEn) {
        const en = f.latexEn
        expect(() => render(en)).not.toThrow()
      }
      expect(f.latexEn ?? f.latex).not.toMatch(CYRILLIC) // English view has English subscripts
      for (const v of f.variables) {
        expect(() => render(v.symbol)).not.toThrow()
        expect(v.symbolEn ?? v.symbol).not.toMatch(CYRILLIC)
      }
      const texts = [
        f.usage?.mn,
        f.usage?.en,
        f.example?.mn,
        f.example?.en,
        ...f.variables.flatMap((v) => [v.meaning.mn, v.meaning.en]),
      ]
      for (const text of texts) {
        if (!text) continue
        expect((text.match(/\$/g) ?? []).length % 2, `unbalanced $ in: ${text}`).toBe(0)
        for (const m of inlineMath(text)) expect(() => render(m), m).not.toThrow()
      }
    },
  )

  test('12 physical constants render in both languages', async () => {
    expect(CONSTANTS).toHaveLength(12)
    for (const c of await getConstants()) {
      expect(() => render(c.symbol)).not.toThrow()
      expect(() => render(constantTex(c.value, 'mn'))).not.toThrow()
      expect(c.name.en).not.toMatch(CYRILLIC)
      expect(c.unit.en).not.toMatch(CYRILLIC)
    }
    expect(constantTex('6.674e-11', 'mn')).toBe('6{,}674 \\cdot 10^{-11}')
    expect(constantTex('6.674e-11', 'en')).toBe('6.674 \\times 10^{-11}')
    expect(constantTex('9.81', 'mn')).toBe('9{,}81')
  })

  test('units are translated to Mongolian notation (used by animation sliders)', () => {
    expect(unitMn('m/s²')).toBe('м/с²')
    expect(unitMn('Ω·m')).toBe('Ом·м')
    expect(() => unitMn('furlong')).toThrow()
  })
})

describe('formula data functions', () => {
  test('topics with counts', async () => {
    const topics = await getFormulaTopics()
    expect(topics).toHaveLength(13)
    expect(topics.reduce((n, t) => n + t.count, 0)).toBe(FORMULAS.length)
  })

  test('getFormulas filters by topic; getFormula finds by id', async () => {
    expect((await getFormulas('optics')).every((f) => f.topicId === 'optics')).toBe(true)
    expect((await getFormula('kinematics-01'))?.latex).toBe('v = \\frac{s}{t}')
    expect(await getFormulas('nope')).toEqual([])
  })

  test('kept hand-written worked examples where the formula is the same', async () => {
    const speed = await getFormula('kinematics-01')
    expect(speed?.example?.mn).toContain('100 / 20 = 5')
    expect(speed?.grades).toEqual([7])
    expect((await getFormula('relativity-05'))?.example).toBeUndefined()
  })

  test('search by Mongolian, English and the formula itself', async () => {
    expect((await searchFormulas('ньютон')).map((f) => f.id)).toContain('dynamics-01')
    expect((await searchFormulas('pressure')).some((f) => f.topicId === 'fluids')).toBe(true)
    expect((await searchFormulas('ohm')).map((f) => f.id)).toContain('electromagnetism-05')
    expect((await searchFormulas('frac', 'optics')).every((f) => f.topicId === 'optics')).toBe(true)
    expect(await searchFormulas('  ')).toEqual([])
  })
})

test('displayTex puts joined equations on separate lines, only at the top level', () => {
  expect(displayTex('a = b, \\quad c = d')).toBe('\\begin{gathered}a = b \\\\ c = d\\end{gathered}')
  expect(displayTex('\\nabla\\cdot\\vec{E}=0,\\; \\nabla\\cdot\\vec{B}=0')).toContain('\\\\')
  expect(displayTex('x_{a, \\quad b} = 1')).toBe('x_{a, \\quad b} = 1')
  expect(displayTex('v = \\frac{s}{t}')).toBe('v = \\frac{s}{t}')
})
