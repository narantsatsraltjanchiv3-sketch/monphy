import { useId, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BackLink } from '../../components/BackLink'
import { Tex } from '../../components/Tex'
import { CONSTANTS } from '../../content/formulas'
import { useLocalized } from '../../lib/useLocalized'
import { type AngleMode, CalcError, evaluate, formatNumber } from '../../tools/calc'

type Key = { label: string; insert?: string; action?: 'clear' | 'back' | 'equals'; aria?: string }

const SCI: Key[] = [
  { label: 'sin', insert: 'sin(' },
  { label: 'cos', insert: 'cos(' },
  { label: 'tan', insert: 'tan(' },
  { label: 'π', insert: 'π' },
  { label: 'e', insert: 'e' },
  { label: 'sin⁻¹', insert: 'asin(', aria: 'arcsin' },
  { label: 'cos⁻¹', insert: 'acos(', aria: 'arccos' },
  { label: 'tan⁻¹', insert: 'atan(', aria: 'arctan' },
  { label: 'ln', insert: 'ln(' },
  { label: 'log', insert: 'log(' },
  { label: '√', insert: '√(' },
  { label: 'x²', insert: '^2' },
  { label: 'xʸ', insert: '^' },
  { label: '(', insert: '(' },
  { label: ')', insert: ')' },
]

/** Constant values are plain numbers like "6.674e-11". */
const constantNumber = (value: string) => (Number.isFinite(Number(value)) ? value : null)

export function CalculatorScreen() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const l = useLocalized()
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [expr, setExpr] = useState('')
  const [angle, setAngle] = useState<AngleMode>('deg')
  const [ans, setAns] = useState(0)
  const [history, setHistory] = useState<{ expr: string; result: number }[]>([])
  const [error, setError] = useState<string | null>(null)

  const preview = useMemo(() => {
    if (!expr.trim()) return null
    try {
      return evaluate(expr, { angle, ans })
    } catch {
      return null
    }
  }, [expr, angle, ans])

  const constants = useMemo(
    () =>
      CONSTANTS.map((c) => ({ c, num: constantNumber(c.value) })).filter(
        (x): x is { c: (typeof CONSTANTS)[number]; num: string } => x.num !== null,
      ),
    [],
  )

  const insert = (text: string) => {
    const el = inputRef.current
    const start = el?.selectionStart ?? expr.length
    const end = el?.selectionEnd ?? expr.length
    const next = expr.slice(0, start) + text + expr.slice(end)
    setExpr(next)
    setError(null)
    requestAnimationFrame(() => {
      el?.focus()
      el?.setSelectionRange(start + text.length, start + text.length)
    })
  }

  const run = () => {
    if (!expr.trim()) return
    try {
      const result = evaluate(expr, { angle, ans })
      setHistory((h) => [{ expr, result }, ...h].slice(0, 6))
      setAns(result)
      setExpr(
        formatNumber(result, 'en').includes('×') ? String(result) : formatNumber(result, 'en'),
      )
      setError(null)
    } catch (e) {
      setError(e instanceof CalcError ? e.code : 'syntax')
    }
  }

  const press = (k: Key) => {
    if (k.action === 'clear') {
      setExpr('')
      setError(null)
    } else if (k.action === 'back') {
      setExpr((s) => s.slice(0, -1))
      setError(null)
    } else if (k.action === 'equals') run()
    else if (k.insert) insert(k.insert)
  }

  const dec = lang === 'mn' ? ',' : '.'
  const PAD: Key[] = [
    { label: '7', insert: '7' },
    { label: '8', insert: '8' },
    { label: '9', insert: '9' },
    { label: '÷', insert: '÷' },
    { label: 'AC', action: 'clear', aria: t('tools.calculator.clear') },
    { label: '4', insert: '4' },
    { label: '5', insert: '5' },
    { label: '6', insert: '6' },
    { label: '×', insert: '×' },
    { label: '⌫', action: 'back', aria: t('tools.calculator.back') },
    { label: '1', insert: '1' },
    { label: '2', insert: '2' },
    { label: '3', insert: '3' },
    { label: '−', insert: '−' },
    { label: 'Ans', insert: 'Ans', aria: t('tools.calculator.ans') },
    { label: '0', insert: '0' },
    { label: dec, insert: dec },
    { label: '×10ˣ', insert: 'E', aria: t('tools.calculator.exp') },
    { label: '+', insert: '+' },
    { label: '=', action: 'equals' },
  ]

  const keyClass = (k: Key) =>
    `min-h-12 rounded-2xl text-lg font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      k.action === 'equals'
        ? 'bg-accent-fill text-white hover:bg-accent-dark'
        : k.action
          ? 'bg-card text-accent hover:bg-line'
          : /^[\d.,]$/.test(k.label)
            ? 'border border-line bg-surface hover:border-neutral-400'
            : 'bg-card hover:bg-line'
    }`

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/tools" label={t('tools.title')} />
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight">{t('tools.calculator.title')}</h1>
        <div
          role="group"
          aria-label={t('tools.calculator.angle')}
          className="inline-flex rounded-full border border-line bg-surface p-1"
        >
          {(['deg', 'rad'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={angle === m}
              onClick={() => setAngle(m)}
              className={`min-h-9 rounded-full px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent ${angle === m ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
            >
              {t(`tools.calculator.${m}`)}
            </button>
          ))}
        </div>
      </div>

      <section className="rounded-3xl border border-line bg-card p-4">
        <label htmlFor={inputId} className="sr-only">
          {t('tools.calculator.input')}
        </label>
        <input
          id={inputId}
          ref={inputRef}
          value={expr}
          onChange={(e) => {
            setExpr(e.target.value)
            setError(null)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              run()
            }
          }}
          placeholder="2 × sin(30) + 5^2"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          inputMode="text"
          className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-right font-mono text-xl focus-visible:outline-2 focus-visible:outline-accent"
        />
        <p aria-live="polite" className="mt-2 min-h-7 text-right text-lg font-bold text-accent">
          {error
            ? t(`tools.calculator.errors.${error}`)
            : preview !== null
              ? `= ${formatNumber(preview, lang)}`
              : ''}
        </p>
      </section>

      <div className="grid grid-cols-5 gap-2">
        {SCI.map((k) => (
          <button
            key={k.label}
            type="button"
            aria-label={k.aria}
            onClick={() => press(k)}
            className={`${keyClass(k)} text-base`}
          >
            {k.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-2">
        {PAD.map((k) => (
          <button
            key={k.label}
            type="button"
            aria-label={k.aria}
            onClick={() => press(k)}
            className={keyClass(k)}
          >
            {k.label}
          </button>
        ))}
      </div>

      <section aria-labelledby="calc-constants">
        <h2 id="calc-constants" className="font-semibold">
          {t('tools.calculator.constants')}
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {constants.map(({ c, num }) => (
            <button
              key={c.symbol}
              type="button"
              title={`${l(c.name)}: ${formatNumber(Number(num), lang)} ${l(c.unit)}`}
              aria-label={`${l(c.name)} (${formatNumber(Number(num), lang)} ${l(c.unit)})`}
              onClick={() => insert(`(${num})`)}
              className="min-h-10 rounded-full border border-line bg-surface px-3 text-sm hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <Tex latex={c.symbol} />
            </button>
          ))}
        </div>
      </section>

      {history.length > 0 && (
        <section aria-labelledby="calc-history">
          <h2 id="calc-history" className="font-semibold">
            {t('tools.calculator.history')}
          </h2>
          <ul className="mt-2 flex flex-col">
            {history.map((h, i) => (
              <li key={i} className="border-t border-line first:border-0">
                <button
                  type="button"
                  onClick={() => {
                    setExpr(h.expr)
                    setError(null)
                  }}
                  className="flex w-full items-baseline justify-between gap-3 py-2 text-left hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="truncate font-mono text-sm text-muted">{h.expr}</span>
                  <span className="shrink-0 font-semibold">{formatNumber(h.result, lang)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-sm text-muted">{t('tools.calculator.help')}</p>
    </div>
  )
}
