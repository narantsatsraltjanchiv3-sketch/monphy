import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { CAREERS, findGroup, formatDuration, getVideoLibrary } from '../../content/videoRepo'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'
import { LoadState } from './LoadState'

/** All videos of one physics lesson, or all career videos. */
export function VideoGroupScreen() {
  const { t } = useTranslation()
  const l = useLocalized()
  const { group: groupId = '' } = useParams()
  const lib = useAsync('video-library', getVideoLibrary)
  const group = lib.data && findGroup(lib.data, groupId)

  return (
    <div className="flex flex-col gap-5">
      <BackLink to="/videos" label={t('videos.title')} />
      {!lib.data ? (
        <LoadState loading={lib.loading} />
      ) : !group ? (
        <p className="rounded-2xl bg-card p-6 text-center text-muted">{t('videos.notFound')}</p>
      ) : (
        <>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              {group.id === CAREERS ? l(group.title) : `${group.id} ${l(group.title)}`}
            </h1>
            <p className="mt-1 text-muted">
              {t('videos.videoCount', { count: group.videos.length })}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.videos.map((v, i) => (
              <li key={v.id}>
                <Link
                  to={`/videos/${group.id}/${v.id}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="relative block">
                    <img
                      src={v.poster}
                      alt=""
                      width={720}
                      height={1280}
                      loading={i < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="aspect-[9/16] w-full bg-neutral-200 object-cover transition group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2 bottom-2 rounded-md bg-black/70 px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">
                      {formatDuration(v.durationS)}
                    </span>
                  </span>
                  <span className="block p-3 text-sm leading-snug font-semibold">
                    {v.number}. {l(v.title)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
