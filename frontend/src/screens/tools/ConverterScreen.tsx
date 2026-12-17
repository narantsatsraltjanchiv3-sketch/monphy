import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BackLink } from '../../components/BackLink'
import { ConvertIcon } from '../../components/icons'
import { useLocalized } from '../../lib/useLocalized'
import { formatNumber } from '../../tools/calc'
import { convert, parseInput, QUANTITIES, type Unit } from '../../tools/units'

const field =
  'min-h-12 w-full rounded-2xl border border-line bg-surface px-4 focus-visible:outline-2 focus-visible:outline-accent'

export function ConverterScreen() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const l = useLocalized()
  const ids = { q: useId(), v: useId(), from: useId(), to: useId() }
  const [qId, setQId] = useState(QUANTITIES[0].id)
  const quantity = QUANTITIES.find((q) => q.id === qId) ?? QUANTITIES[0]
  const [fromId, setFromId] = useState(quantity.units[0].id)
  const [toId, setToId] = useState(quantity.units[1].id)
  const [text, setText] = useState('1')

  const from = quantity.units.find((u) => u.id === fromId) ?? quantity.units[0]
  const to = quantity.units.find((u) => u.id === toId) ?? quantity.units[1]
  const value = parseInput(text)
  const result = value === null ? null : convert(value, from, to)

  const pickQuantity = (id: string) => {
    const q = QUANTITIES.find((x) => x.id === id) ?? QUANTITIES[0]
    setQId(q.id)
    setFromId(q.units[0].id)
    setToId(q.units[1].id)
  }

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/tools" label={t('tools.title')} />
      <h1 className="text-3xl font-bold tracking-tight">{t('tools.converter.title')}</h1>

      <div>
        <label htmlFor={ids.q} className="font-semibold">
          {t('tools.converter.quantity')}
        </label>
        <select
          id={ids.q}
          value={qId}
          onChange={(e) => pickQuantity(e.target.value)}
          className={`mt-2 ${field}`}
        >
          {QUANTITIES.map((q) => (
            <option key={q.id} value={q.id}>
              {l(q.name)}
            </option>
          ))}
        </select>
      </div>

      <section className="flex flex-col gap-3 rounded-3xl border border-line bg-card p-4">
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <label htmlFor={ids.v} className="sr-only">
            {t('tools.converter.value')}
          </label>
          <input
            id={ids.v}
            inputMode="decimal"
            autoComplete="off"
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={text.trim() !== '' && value === null}
            className={`${field} text-lg font-semibold`}
          />
          <label htmlFor={ids.from} className="sr-only">
            {t('tools.converter.from')}
          </label>
          <select
            id={ids.from}
            value={from.id}
            onChange={(e) => setFromId(e.target.value)}
            className={`${field} max-w-44`}
          >
            {quantity.units.map((u) => (
              <option key={u.id} value={u.id}>
                {l(u.symbol)} · {l(u.name)}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => {
            setFromId(to.id)
            setToId(from.id)
          }}
          className="mx-auto flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ConvertIcon className="rotate-90" width={18} height={18} />
          {t('tools.converter.swap')}
        </button>

        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <output
            htmlFor={`${ids.v} ${ids.from} ${ids.to}`}
            aria-live="polite"
            className="flex min-h-12 items-center overflow-x-auto rounded-2xl bg-surface px-4 text-lg font-bold text-accent"
          >
            {result === null ? '—' : formatNumber(result, lang)}
          </output>
          <label htmlFor={ids.to} className="sr-only">
            {t('tools.converter.to')}
          </label>
          <select
            id={ids.to}
            value={to.id}
            onChange={(e) => setToId(e.target.value)}
            className={`${field} max-w-44`}
          >
            {quantity.units.map((u) => (
              <option key={u.id} value={u.id}>
                {l(u.symbol)} · {l(u.name)}
              </option>
            ))}
          </select>
        </div>
      </section>

      {value !== null && result !== null && (
        <p className="text-center text-muted">
          {formatNumber(value, lang)} {l(from.symbol)} = {formatNumber(result, lang)} {l(to.symbol)}
        </p>
      )}
      {text.trim() !== '' && value === null && (
        <p role="alert" className="text-center text-accent">
          {t('tools.converter.invalid')}
        </p>
      )}

      <section aria-labelledby="all-units" className="rounded-3xl border border-line p-5">
        <h2 id="all-units" className="font-semibold">
          {t('tools.converter.allUnits')}
        </h2>
        <ul className="mt-2 flex flex-col">
          {biggestFirst(quantity.units).map((u) => (
            <li
              key={u.id}
              className="flex items-baseline justify-between gap-3 border-t border-line py-2 first:border-0"
            >
              <span className="text-sm text-muted">{l(u.name)}</span>
              <span className="text-right font-medium">
                {value === null ? '—' : formatNumber(convert(value, from, u), lang)} {l(u.symbol)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/** Biggest unit first (tonne … atomic mass unit). Temperature scales have no single factor: kept as they are. */
function biggestFirst(units: Unit[]): Unit[] {
  if (units.some((u) => u.factor === undefined)) return units
  return [...units].sort((a, b) => (b.factor ?? 0) - (a.factor ?? 0))
}
