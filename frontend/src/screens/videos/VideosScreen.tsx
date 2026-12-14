import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { ChevronIcon } from '../../components/icons'
import { getVideoLibrary, type VideoGroup } from '../../content/videoRepo'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'
import { LoadState } from './LoadState'

/** Videos home: the career series, then the physics Shorts by chapter and lesson. */
export function VideosScreen() {
  const { t } = useTranslation()
  const l = useLocalized()
  const lib = useAsync('video-library', getVideoLibrary)

  return (
    <div className="flex flex-col gap-5">
      <BackLink to="/home" label={t('nav.home')} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('videos.title')}</h1>
        <p className="mt-1 text-muted">{t('videos.subtitle')}</p>
      </div>

      {!lib.data ? (
        <LoadState loading={lib.loading} />
      ) : (
        <>
          <section aria-labelledby="videos-physics">
            <h2 id="videos-physics" className="text-xl font-bold tracking-tight">
              {l(lib.data.physics.title)}
            </h2>
            <p className="text-sm text-muted">{t('videos.physicsNote')}</p>
            {lib.data.physics.chapters.map((c) => (
              <div key={c.number} className="mt-4">
                <h3 className="mb-2 font-semibold">
                  {t('videos.chapter', { number: c.number })}. {l(c.title)}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {c.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <GroupLink group={lesson} label={`${lesson.id} ${l(lesson.title)}`} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-labelledby="videos-careers">
            <h2 id="videos-careers" className="text-xl font-bold tracking-tight">
              {l(lib.data.careers.title)}
            </h2>
            <p className="mb-3 text-sm text-muted">{t('videos.careersNote')}</p>
            <GroupLink group={lib.data.careers} label={l(lib.data.careers.title)} />
          </section>
        </>
      )}
    </div>
  )
}

function GroupLink({ group, label }: { group: VideoGroup; label: string }) {
  const { t } = useTranslation()
  const first = group.videos[0]
  return (
    <Link
      to={`/videos/${group.id}`}
      className="group flex items-center gap-3 rounded-2xl border border-line bg-card p-2 pr-3 transition hover:border-neutral-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {first && (
        <img
          src={first.poster}
          alt=""
          width={48}
          height={85}
          loading="lazy"
          decoding="async"
          className="h-[85px] w-12 shrink-0 rounded-xl bg-neutral-200 object-cover"
        />
      )}
      <span className="min-w-0 flex-1">
        <span className="block leading-snug font-semibold">{label}</span>
        <span className="block text-sm text-muted">
          {t('videos.videoCount', { count: group.videos.length })}
        </span>
      </span>
      <ChevronIcon className="shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-accent" />
    </Link>
  )
}
