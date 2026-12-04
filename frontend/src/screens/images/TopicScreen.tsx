import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { ImageGrid } from '../../components/ImageGrid'
import { SearchBox } from '../../components/SearchBox'
import { getImages, getTopics, searchImages } from '../../content/imageRepo'
import { isGrade, type Grade } from '../../content/types'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'
import { ImageViewer } from './ImageViewer'

export const ALL = 'all'

/** Gallery for a grade + topic, with topic filter chips, search and the full-screen viewer. */
export function TopicScreen() {
  const { grade: raw, topicId = ALL } = useParams()
  const grade = Number(raw)
  if (!isGrade(grade)) return <Navigate to="/images" replace />
  return <TopicGallery grade={grade} topicId={topicId} />
}

function TopicGallery({ grade, topicId }: { grade: Grade; topicId: string }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const { imageId } = useParams()
  const [query, setQuery] = useState('')

  const topics = useAsync(`topics:${grade}`, () => getTopics(grade))
  const images = useAsync(`images:${grade}:${topicId}:${query}`, async () => {
    const base = await getImages(grade, topicId === ALL ? undefined : topicId)
    if (!query.trim()) return base
    const hits = new Set((await searchImages(query, grade)).map((i) => i.id))
    return base.filter((i) => hits.has(i.id))
  })

  const topic = topics.data?.find((tp) => tp.id === topicId)
  const basePath = `/images/${grade}/${topicId}`
  const items = useMemo(() => images.data ?? [], [images.data])

  if (topics.data && topicId !== ALL && !topic) return <Navigate to={`/images/${grade}`} replace />

  const chip = (active: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center rounded-full border px-4 text-sm font-medium whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-accent ${
      active
        ? 'border-ink bg-ink text-surface'
        : 'border-line bg-surface text-ink hover:border-neutral-400'
    }`

  return (
    <div className="flex flex-col gap-4">
      <BackLink to={`/images/${grade}`} label={t('images.grade', { grade })} />
      <h1 className="text-3xl font-bold tracking-tight">
        {topic ? l(topic.name) : t('images.allImages')}
      </h1>

      <nav aria-label={t('images.filterLabel')} className="-mx-4 overflow-x-auto px-4 pb-1">
        <ul className="flex gap-2">
          <li>
            <Link
              to={`/images/${grade}/${ALL}`}
              className={chip(topicId === ALL)}
              aria-current={topicId === ALL ? 'page' : undefined}
            >
              {t('images.allTopics')}
            </Link>
          </li>
          {topics.data?.map((tp) => (
            <li key={tp.id}>
              <Link
                to={`/images/${grade}/${tp.id}`}
                className={chip(tp.id === topicId)}
                aria-current={tp.id === topicId ? 'page' : undefined}
              >
                {l(tp.name)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SearchBox
        value={query}
        onChange={setQuery}
        label={t('images.searchLabel')}
        placeholder={t('images.searchPlaceholder')}
      />

      {items.length > 0 ? (
        <ImageGrid items={items} linkFor={(i) => `${basePath}/${i.id}`} />
      ) : (
        !images.loading && (
          <p className="rounded-2xl bg-card p-6 text-center text-muted">{t('images.noResults')}</p>
        )
      )}

      {imageId && images.data && <ImageViewer items={items} basePath={basePath} />}
    </div>
  )
}
