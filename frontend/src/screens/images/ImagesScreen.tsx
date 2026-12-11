import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ImageGrid } from '../../components/ImageGrid'
import { SearchBox } from '../../components/SearchBox'
import { getAnimationLessons } from '../../content/animations'
import { getGradeSummaries, searchImages } from '../../content/imageRepo'
import { useAsync } from '../../lib/useAsync'

/** Section 1 home: 7 grade cards + search across all grades. */
export function ImagesScreen() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const grades = useAsync('grades', getGradeSummaries)
  // Animations are grade 6 only for now
  const anim6 = useAsync('animations:6', () => getAnimationLessons(6))
  const animCount = anim6.data?.reduce((n, l) => n + l.items.length, 0) ?? 0
  const results = useAsync(`search:${query}`, () => searchImages(query))
  const searching = query.trim().length > 0

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('images.title')}</h1>
        <p className="mt-1 text-muted">{t('images.subtitle')}</p>
      </div>

      <SearchBox
        value={query}
        onChange={setQuery}
        label={t('images.searchLabel')}
        placeholder={t('images.searchPlaceholder')}
      />

      {searching ? (
        <section aria-live="polite">
          <h2 className="mb-3 font-semibold">
            {t('images.searchResults', { query: query.trim() })}
          </h2>
          {results.data && results.data.length > 0 ? (
            <ImageGrid
              items={results.data}
              linkFor={(i) => `/images/${i.grade}/${i.topicId}/${i.id}`}
            />
          ) : (
            !results.loading && (
              <p className="rounded-2xl bg-card p-6 text-center text-muted">
                {t('images.noResults')}
              </p>
            )
          )}
        </section>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {grades.data?.map((g) => (
            <li key={g.grade}>
              <Link
                to={`/images/${g.grade}`}
                className="flex min-h-32 flex-col justify-between rounded-3xl border border-line bg-card p-4 transition hover:border-neutral-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="text-4xl font-bold tracking-tight text-accent">{g.grade}</span>
                <span>
                  <span className="block font-semibold">
                    {t('images.grade', { grade: g.grade })}
                  </span>
                  <span className="block text-sm text-muted">
                    {t('images.topicCount', { count: g.topicCount })} ·{' '}
                    {t('images.imageCount', { count: g.imageCount })}
                    {g.grade === 6 && animCount > 0 && (
                      <> · {t('animations.lessonCount', { count: animCount })}</>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
