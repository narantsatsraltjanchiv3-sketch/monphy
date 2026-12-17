import { useTranslation } from 'react-i18next'
import {
  NON_SI,
  SI_BASE,
  SI_COMMON,
  SI_DERIVED,
  SI_PREFIXES,
  type SiUnit,
} from '../content/siUnits'
import { useLocalized } from '../lib/useLocalized'
import { Tex } from './Tex'

function UnitRows({ items }: { items: SiUnit[] }) {
  const l = useLocalized()
  return (
    <ul className="mt-2 flex flex-col">
      {items.map((u) => (
        <li
          key={u.name.en + u.quantity.en}
          className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 border-t border-line py-2 first:border-0"
        >
          <span className="text-lg">
            <Tex latex={u.q} />
          </span>
          <span className="min-w-0 text-sm">
            {l(u.quantity)}
            <span className="block text-muted">{l(u.name)}</span>
          </span>
          <span className="text-right whitespace-nowrap">
            <span className="font-semibold">{l(u.symbol)}</span>
            {u.base && <span className="block text-sm text-muted">= {l(u.base)}</span>}
            {u.rel && <span className="block text-sm text-muted">{l(u.rel)}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** SI base units, derived units and prefixes (Formulas page). */
export function UnitsTable() {
  const { t } = useTranslation()
  const l = useLocalized()
  return (
    <section
      aria-labelledby="units-title"
      className="rounded-3xl border border-line bg-surface p-5"
    >
      <h2 id="units-title" className="text-lg font-semibold">
        {t('units.title')}
      </h2>
      <details className="group mt-2" open>
        <summary className="min-h-10 cursor-pointer py-2 font-medium text-accent">
          {t('units.base')}
        </summary>
        <UnitRows items={SI_BASE} />
      </details>
      <details className="mt-2">
        <summary className="min-h-10 cursor-pointer py-2 font-medium text-accent">
          {t('units.derived')}
        </summary>
        <UnitRows items={SI_DERIVED} />
      </details>
      <details className="mt-2">
        <summary className="min-h-10 cursor-pointer py-2 font-medium text-accent">
          {t('units.common')}
        </summary>
        <UnitRows items={SI_COMMON} />
      </details>
      <details className="mt-2">
        <summary className="min-h-10 cursor-pointer py-2 font-medium text-accent">
          {t('units.nonSi')}
        </summary>
        <UnitRows items={NON_SI} />
      </details>
      <details className="mt-2">
        <summary className="min-h-10 cursor-pointer py-2 font-medium text-accent">
          {t('units.prefixes')}
        </summary>
        <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
          {SI_PREFIXES.map((p) => (
            <li
              key={p.name.en}
              className="flex items-baseline justify-between gap-2 border-t border-line py-2"
            >
              <span className="text-sm">
                {l(p.name)} <span className="font-semibold">({l(p.symbol)})</span>
              </span>
              <Tex latex={`10^{${p.power}}`} />
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}
