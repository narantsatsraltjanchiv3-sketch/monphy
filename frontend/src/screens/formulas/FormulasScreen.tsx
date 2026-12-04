import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ConstantsList } from '../../components/ConstantsList'
import { FormulaList } from '../../components/FormulaList'
import { UnitsTable } from '../../components/UnitsTable'
import { ChevronIcon } from '../../components/icons'
import { SearchBox } from '../../components/SearchBox'
import { getFormulaTopics, searchFormulas } from '../../content/formulaRepo'
import { useFavorites } from '../../lib/favorites'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

export function FormulasScreen() {
  const { t } = useTranslation()
  const l = useLocalized()
  const [query, setQuery] = useState('')
  const { ids } = useFavorites()
  const topics = useAsync('formula-topics', getFormulaTopics)
  const results = useAsync(`formula-search:${query}`, () => searchFormulas(query))
  const searching = query.trim().length > 0

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('formulas.title')}</h1>
        <p className="mt-1 text-muted">{t('formulas.subtitle')}</p>
      </div>

      <SearchBox
        value={query}
        onChange={setQuery}
        label={t('formulas.searchLabel')}
        placeholder={t('formulas.searchPlaceholder')}
      />

      {searching ? (
        <section aria-live="polite">
          <h2 className="mb-3 font-semibold">
            {t('formulas.searchResults', { query: query.trim() })}
          </h2>
          {results.data?.length ? (
            <FormulaList items={results.data} />
          ) : (
            !results.loading && (
              <p className="rounded-2xl bg-card p-6 text-center text-muted">
                {t('formulas.noResults')}
              </p>
            )
          )}
        </section>
      ) : (
        <>
          <Link
            to="/formulas/favorites"
            className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-4 hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              aria-hidden
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-2xl text-accent"
            >
              ★
            </span>
            <span className="flex-1">
              <span className="block font-semibold">{t('formulas.favorites')}</span>
              <span className="block text-sm text-muted">
                {t('formulas.count', { count: ids.length })}
              </span>
            </span>
            <ChevronIcon className="text-neutral-400" />
          </Link>

          <ul className="grid gap-3 sm:grid-cols-2">
            {topics.data?.map((topic) => (
              <li key={topic.id}>
                <Link
                  to={`/formulas/${topic.id}`}
                  className="flex min-h-24 items-center gap-4 rounded-3xl border border-line bg-card p-4 transition hover:border-neutral-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span
                    aria-hidden
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface font-serif text-xl font-bold text-accent italic shadow-[0_0_0_1px_var(--color-line)]"
                  >
                    {topic.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-tight font-semibold">{l(topic.name)}</span>
                    <span className="mt-1 block text-sm text-muted">
                      {t('formulas.count', { count: topic.count })}
                    </span>
                  </span>
                  <ChevronIcon className="shrink-0 text-neutral-400" />
                </Link>
              </li>
            ))}
          </ul>

          <ConstantsList />
          <UnitsTable />
        </>
      )}
    </div>
  )
}
