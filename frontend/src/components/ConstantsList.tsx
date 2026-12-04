import { useTranslation } from 'react-i18next'
import { getConstants } from '../content/formulaRepo'
import { constantTex } from '../content/formulaText'
import { useAsync } from '../lib/useAsync'
import { useLocalized } from '../lib/useLocalized'
import { Tex } from './Tex'

/** The physical constants table (from the formula library). */
export function ConstantsList() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const l = useLocalized()
  const constants = useAsync('constants', getConstants)
  if (!constants.data?.length) return null

  return (
    <section
      aria-labelledby="constants-title"
      className="rounded-3xl border border-line bg-surface p-5"
    >
      <h2 id="constants-title" className="text-lg font-semibold">
        {t('formulas.constants')}
      </h2>
      <ul className="mt-3 flex flex-col">
        {constants.data.map((c) => (
          <li
            key={c.symbol}
            className="flex items-baseline gap-3 border-t border-line py-2 first:border-0"
          >
            <span className="w-10 shrink-0 text-lg">
              <Tex latex={c.symbol} />
            </span>
            <span className="min-w-0 flex-1 text-sm">{l(c.name)}</span>
            <span className="shrink-0 text-right text-sm whitespace-nowrap">
              <Tex latex={constantTex(c.value, lang)} />{' '}
              <span className="text-muted">{l(c.unit)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
