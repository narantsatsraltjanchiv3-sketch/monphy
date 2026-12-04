/**
 * Scientific calculator engine. Parses the expression itself (no eval), so typed text can never run code.
 *
 * Supports: + − × ÷ ^ ( ) and implicit multiplication (2π, 3(4+1), 2sin30),
 * unary minus, % (per cent), ! (factorial), ×10^ via "E" (6.02E23),
 * functions sin cos tan asin acos atan sinh cosh tanh sqrt cbrt ln log abs exp,
 * constants π e and Ans. Decimal comma (Mongolian) and point both work.
 */

export type AngleMode = 'deg' | 'rad'

export type CalcErrorCode = 'syntax' | 'domain' | 'divzero' | 'overflow' | 'empty'

export class CalcError extends Error {
  code: CalcErrorCode
  constructor(code: CalcErrorCode) {
    super(code)
    this.code = code
  }
}

type Tok =
  | { t: 'num'; v: number }
  | { t: 'op'; v: '+' | '-' | '*' | '/' | '^' }
  | { t: 'post'; v: '!' | '%' }
  | { t: 'fn'; v: string }
  | { t: 'id'; v: string }
  | { t: '(' }
  | { t: ')' }

const FUNCS = [
  'asin',
  'acos',
  'atan',
  'sinh',
  'cosh',
  'tanh',
  'sin',
  'cos',
  'tan',
  'sqrt',
  'cbrt',
  'ln',
  'log',
  'abs',
  'exp',
] as const

const NAMES = ['ans', 'pi', 'π', 'e'] as const

function tokenize(src: string): Tok[] {
  const s = src
    .replace(/[×·∙]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/√/g, 'sqrt')
    .replace(/∛/g, 'cbrt')
    .replace(/\s+/g, '')
    .toLowerCase()
  const out: Tok[] = []
  let i = 0
  while (i < s.length) {
    const c = s[i]
    // number: 12  3.5  3,5  .5  6.02e23  1e-7
    const num = /^(\d+([.,]\d*)?|[.,]\d+)(e[+-]?\d+)?/.exec(s.slice(i))
    if (num) {
      const v = Number(num[0].replace(',', '.'))
      if (!Number.isFinite(v)) throw new CalcError('overflow')
      out.push({ t: 'num', v })
      i += num[0].length
      continue
    }
    if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c as '+' })
      i++
      continue
    }
    if (c === '!' || c === '%') {
      out.push({ t: 'post', v: c })
      i++
      continue
    }
    if (c === '(' || c === '[') {
      out.push({ t: '(' })
      i++
      continue
    }
    if (c === ')' || c === ']') {
      out.push({ t: ')' })
      i++
      continue
    }
    const rest = s.slice(i)
    const fn = FUNCS.find((f) => rest.startsWith(f))
    if (fn) {
      out.push({ t: 'fn', v: fn })
      i += fn.length
      continue
    }
    const name = NAMES.find((n) => rest.startsWith(n))
    if (name) {
      out.push({ t: 'id', v: name === 'pi' ? 'π' : name })
      i += name.length
      continue
    }
    throw new CalcError('syntax')
  }
  return out
}

const factorial = (n: number) => {
  if (n < 0 || !Number.isInteger(n)) throw new CalcError('domain')
  if (n > 170) throw new CalcError('overflow')
  let r = 1
  for (let k = 2; k <= n; k++) r *= k
  return r
}

/**
 * Grammar (precedence low → high):
 *   expr   = term (('+'|'-') term)*
 *   term   = unary (('*'|'/'|implicit) unary)*
 *   unary  = '-' unary | '+' unary | power
 *   power  = postfix ('^' unary)?          (right-assoc, so 2^-1 and -2^2 = -4 work)
 *   postfix= atom ('!' | '%')*
 *   atom   = num | id | fn atom-or-unary | '(' expr ')'
 */
export function evaluate(src: string, opts: { angle?: AngleMode; ans?: number } = {}): number {
  const angle = opts.angle ?? 'deg'
  const toks = tokenize(src)
  if (!toks.length) throw new CalcError('empty')
  let p = 0
  const peek = () => toks[p]
  const next = () => toks[p++]

  const toRad = (x: number) => (angle === 'deg' ? (x * Math.PI) / 180 : x)
  const fromRad = (x: number) => (angle === 'deg' ? (x * 180) / Math.PI : x)
  // sin 180° should be exactly 0, not 1.2e-16
  const clean = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x)

  const apply = (fn: string, x: number): number => {
    switch (fn) {
      case 'sin':
        return clean(Math.sin(toRad(x)))
      case 'cos':
        return clean(Math.cos(toRad(x)))
      case 'tan': {
        const c = Math.cos(toRad(x))
        if (Math.abs(c) < 1e-12) throw new CalcError('domain')
        return clean(Math.tan(toRad(x)))
      }
      case 'asin':
      case 'acos':
        if (x < -1 || x > 1) throw new CalcError('domain')
        return fromRad(fn === 'asin' ? Math.asin(x) : Math.acos(x))
      case 'atan':
        return fromRad(Math.atan(x))
      case 'sinh':
        return Math.sinh(x)
      case 'cosh':
        return Math.cosh(x)
      case 'tanh':
        return Math.tanh(x)
      case 'sqrt':
        if (x < 0) throw new CalcError('domain')
        return Math.sqrt(x)
      case 'cbrt':
        return Math.cbrt(x)
      case 'ln':
        if (x <= 0) throw new CalcError('domain')
        return Math.log(x)
      case 'log':
        if (x <= 0) throw new CalcError('domain')
        return Math.log10(x)
      case 'abs':
        return Math.abs(x)
      case 'exp':
        return Math.exp(x)
    }
    throw new CalcError('syntax')
  }

  const startsAtom = (k: Tok | undefined) =>
    !!k && (k.t === 'num' || k.t === 'id' || k.t === 'fn' || k.t === '(')

  function atom(): number {
    const k = next()
    if (!k) throw new CalcError('syntax')
    if (k.t === 'num') return k.v
    if (k.t === 'id') {
      if (k.v === 'π') return Math.PI
      if (k.v === 'e') return Math.E
      if (k.v === 'ans') return opts.ans ?? 0
    }
    if (k.t === '(') {
      const v = expr()
      // A missing ")" at the very end is forgiven, like on most calculators
      if (peek()?.t === ')') next()
      else if (p < toks.length) throw new CalcError('syntax')
      return v
    }
    if (k.t === 'fn') return apply(k.v, unary())
    throw new CalcError('syntax')
  }

  function postfix(): number {
    let v = atom()
    for (let k = peek(); k?.t === 'post'; k = peek()) {
      next()
      v = k.v === '!' ? factorial(v) : v / 100
    }
    return v
  }

  function power(): number {
    const base = postfix()
    const k = peek()
    if (k?.t === 'op' && k.v === '^') {
      next()
      const exp = unary()
      const v = Math.pow(base, exp)
      if (Number.isNaN(v)) throw new CalcError('domain')
      return v
    }
    return base
  }

  function unary(): number {
    const k = peek()
    if (k?.t === 'op' && (k.v === '-' || k.v === '+')) {
      next()
      const v = unary()
      return k.v === '-' ? -v : v
    }
    return power()
  }

  function term(): number {
    let v = unary()
    for (;;) {
      const k = peek()
      if (k?.t === 'op' && (k.v === '*' || k.v === '/')) {
        next()
        const r = unary()
        if (k.v === '/' && r === 0) throw new CalcError('divzero')
        v = k.v === '*' ? v * r : v / r
      } else if (startsAtom(k)) {
        v *= unary() // implicit: 2π, 3(4), 2sin30
      } else return v
    }
  }

  function expr(): number {
    let v = term()
    for (let k = peek(); k?.t === 'op' && (k.v === '+' || k.v === '-'); k = peek()) {
      next()
      const r = term()
      v = k.v === '+' ? v + r : v - r
    }
    return v
  }

  const result = expr()
  if (p < toks.length) throw new CalcError('syntax')
  if (Number.isNaN(result)) throw new CalcError('domain')
  if (!Number.isFinite(result)) throw new CalcError('overflow')
  return result
}

/**
 * Shows up to 10 significant digits; very big or small numbers as 6,02 × 10²³.
 * Mongolian uses a decimal comma.
 */
export function formatNumber(x: number, lang: 'mn' | 'en' = 'mn'): string {
  const dec = lang === 'mn' ? ',' : '.'
  if (x === 0) return '0'
  const abs = Math.abs(x)
  if (abs >= 1e10 || abs < 1e-6) {
    const [m, e] = x.toExponential(8).split('e')
    const mant = String(Number(m)).replace('.', dec)
    const sup = String(Number(e))
      .split('')
      .map((ch) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(ch)])
      .join('')
    return `${mant} × 10${sup}`
  }
  return String(Number(x.toPrecision(10))).replace('.', dec)
}
