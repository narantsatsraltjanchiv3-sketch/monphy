import { DAILY } from '../content/daily'
import { TERMS } from '../content/dictionary'
import { CalcError, evaluate, formatNumber } from './calc'
import { dailyItem, localDayNumber } from './daily'
import { searchTerms } from './dictionarySearch'
import { convert, parseInput, QUANTITIES } from './units'

const unit = (q: string, u: string) => {
  const quantity = QUANTITIES.find((x) => x.id === q)!
  return quantity.units.find((x) => x.id === u)!
}

describe('calculator', () => {
  test.each([
    ['2+3*4', 14],
    ['(2+3)*4', 20],
    ['2^3^2', 512],
    ['-2^2', -4],
    ['2^-1', 0.5],
    ['10/4', 2.5],
    ['3,5 + 1.5', 5],
    ['6.02e23 / 1e23', 6.02],
    ['2π', 2 * Math.PI],
    ['3(4+1)', 15],
    ['2sin30', 1],
    ['sin(30)', 0.5],
    ['cos 60', 0.5],
    ['sin(180)', 0],
    ['asin(1)', 90],
    ['√(16)+cbrt(27)', 7],
    ['log(1000)', 3],
    ['ln(e)', 1],
    ['5!', 120],
    ['50%', 0.5],
    ['12 × 3 ÷ 4 − 1', 8],
    ['(1+2', 3],
  ])('%s = %s', (expr, expected) => {
    expect(evaluate(expr)).toBeCloseTo(expected, 10)
  })

  test('radians and Ans', () => {
    expect(evaluate('sin(π/2)', { angle: 'rad' })).toBeCloseTo(1)
    expect(evaluate('Ans*2', { ans: 21 })).toBe(42)
  })

  test.each([
    ['1/0', 'divzero'],
    ['sqrt(-1)', 'domain'],
    ['log(0)', 'domain'],
    ['asin(2)', 'domain'],
    ['tan(90)', 'domain'],
    ['2+', 'syntax'],
    ['2)', 'syntax'],
    ['alert(1)', 'syntax'],
    ['', 'empty'],
    ['10^400', 'overflow'],
  ])('%s → %s error', (expr, code) => {
    expect(() => evaluate(expr)).toThrowError(CalcError)
    try {
      evaluate(expr)
    } catch (e) {
      expect((e as CalcError).code).toBe(code)
    }
  })

  test('formats numbers per language', () => {
    expect(formatNumber(2.5, 'mn')).toBe('2,5')
    expect(formatNumber(2.5, 'en')).toBe('2.5')
    expect(formatNumber(0.1 + 0.2, 'en')).toBe('0.3')
    expect(formatNumber(6.022e23, 'en')).toBe('6.022 × 10²³')
    expect(formatNumber(1.6e-19, 'mn')).toBe('1,6 × 10⁻¹⁹')
  })
})

describe('unit converter', () => {
  test('common conversions', () => {
    expect(convert(72, unit('speed', 'kmh'), unit('speed', 'mps'))).toBeCloseTo(20)
    expect(convert(1, unit('length', 'km'), unit('length', 'cm'))).toBeCloseTo(1e5)
    expect(convert(1, unit('pressure', 'atm'), unit('pressure', 'mmHg'))).toBeCloseTo(760, 3)
    expect(convert(1, unit('energy', 'kWh'), unit('energy', 'J'))).toBe(3.6e6)
    expect(convert(1, unit('density', 'gcm3'), unit('density', 'kgm3'))).toBe(1000)
    expect(convert(180, unit('angle', 'deg'), unit('angle', 'rad'))).toBeCloseTo(Math.PI)
  })

  test('temperature scales with offsets', () => {
    expect(convert(0, unit('temperature', 'C'), unit('temperature', 'K'))).toBeCloseTo(273.15)
    expect(convert(100, unit('temperature', 'C'), unit('temperature', 'F'))).toBeCloseTo(212)
    expect(convert(-40, unit('temperature', 'F'), unit('temperature', 'C'))).toBeCloseTo(-40)
    expect(convert(300, unit('temperature', 'K'), unit('temperature', 'C'))).toBeCloseTo(26.85)
  })

  test('every unit converts there and back', () => {
    for (const q of QUANTITIES) {
      expect(new Set(q.units.map((u) => u.id)).size).toBe(q.units.length)
      for (const u of q.units)
        expect(convert(convert(7, u, q.units[0]), q.units[0], u)).toBeCloseTo(7, 6)
    }
  })

  test('reads Mongolian and English number input', () => {
    expect(parseInput('12,5')).toBe(12.5)
    expect(parseInput(' 3e8 ')).toBe(3e8)
    expect(parseInput('−4')).toBe(-4)
    expect(parseInput('abc')).toBeNull()
    expect(parseInput('')).toBeNull()
  })
})

describe('daily tip / problem', () => {
  test('content is complete in both languages', () => {
    expect(DAILY.length).toBeGreaterThanOrEqual(60)
    expect(new Set(DAILY.map((d) => d.id)).size).toBe(DAILY.length)
    for (const d of DAILY) {
      const texts = d.kind === 'tip' ? [d.title, d.text] : [d.question, d.answer, d.solution]
      for (const x of texts) {
        expect(x.mn.trim()).not.toBe('')
        expect(x.en.trim()).not.toBe('')
        expect((x.mn.match(/\$/g) ?? []).length % 2).toBe(0)
        expect((x.en.match(/\$/g) ?? []).length % 2).toBe(0)
      }
    }
  })

  test('same item all day, next item tomorrow (local time)', () => {
    const morning = new Date(2026, 11, 2, 0, 5)
    const night = new Date(2026, 11, 2, 23, 55)
    const tomorrow = new Date(2026, 11, 3, 0, 5)
    expect(localDayNumber(night)).toBe(localDayNumber(morning))
    expect(localDayNumber(tomorrow)).toBe(localDayNumber(morning) + 1)
    expect(dailyItem(0, morning)).toBe(dailyItem(0, night))
    expect(dailyItem(0, tomorrow)).toBe(dailyItem(1, morning))
    expect(dailyItem(-1, morning)).toBeTruthy()
  })
})

describe('dictionary', () => {
  test('terms are unique and bilingual', () => {
    expect(TERMS.length).toBeGreaterThanOrEqual(100)
    expect(new Set(TERMS.map((x) => x.id)).size).toBe(TERMS.length)
    for (const x of TERMS) {
      expect(x.mn).toMatch(/[А-яЁёӨөҮү]/)
      expect(x.def.mn).toMatch(/[А-яЁёӨөҮү]/)
      expect(x.def.en).toBeTruthy()
    }
  })

  test('search works in both languages, ignoring case', () => {
    expect(searchTerms('density').map((x) => x.id)).toContain(
      TERMS.find((x) => x.en.toLowerCase() === 'density')!.id,
    )
    expect(searchTerms('НЯГТ')[0].en.toLowerCase()).toBe('density')
    expect(searchTerms('zzzzqqq')).toEqual([])
    const mech = searchTerms('', 'mechanics')
    expect(mech.length).toBeGreaterThan(0)
    expect(mech.every((x) => x.topic === 'mechanics')).toBe(true)
  })
})
