import { useTranslation } from 'react-i18next'
import { Link, Navigate, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { ChevronIcon } from '../../components/icons'
import { getImages, getTopics } from '../../content/imageRepo'
import { isGrade, type Grade } from '../../content/types'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

/** Topics for one grade, each with a thumbnail and image count. */
export function GradeScreen() {
  const { grade: raw } = useParams()
  const grade = Number(raw)
  if (!isGrade(grade)) return <Navigate to="/images" replace />
  return <GradeTopics grade={grade} />
}

function GradeTopics({ grade }: { grade: Grade }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const data = useAsync(`grade:${grade}`, async () => {
    const [topics, images] = await Promise.all([getTopics(grade), getImages(grade)])
    return topics.map((topic) => {
      const own = images.filter((i) => i.topicId === topic.id)
      return { topic, count: own.length, cover: own[0] }
    })
  })

  return (
    <div className="flex flex-col gap-4">
      <BackLink to="/images" label={t('images.title')} />
      <h1 className="text-3xl font-bold tracking-tight">{t('images.grade', { grade })}</h1>

      <ul className="flex flex-col gap-3">
        {data.data?.map(({ topic, count, cover }) => (
          <li key={topic.id}>
            <Link
              to={`/images/${grade}/${topic.id}`}
              className="flex items-center gap-4 rounded-3xl border border-line bg-card p-3 transition hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {cover && (
                <img
                  src={cover.src}
                  alt=""
                  width={96}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="h-18 w-24 shrink-0 rounded-2xl border border-line bg-white object-cover"
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-lg leading-tight font-semibold">{l(topic.name)}</span>
                <span className="mt-1 block text-sm text-muted">
                  {t('images.imageCount', { count })}
                </span>
              </span>
              <ChevronIcon className="shrink-0 text-neutral-400" />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to={`/images/${grade}/all`}
        className="self-center rounded-xl px-3 py-2 font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent"
      >
        {t('images.allImages')}
      </Link>
    </div>
  )
}
