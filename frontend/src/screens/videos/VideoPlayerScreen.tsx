import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { ChevronIcon } from '../../components/icons'
import { CAREERS, findGroup, getVideoLibrary, type Video } from '../../content/videoRepo'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'
import { LoadState } from './LoadState'

/** Vertical 9:16 player with captions, the narration text, and previous/next. */
export function VideoPlayerScreen() {
  const { t } = useTranslation()
  const l = useLocalized()
  const { group: groupId = '', videoId = '' } = useParams()
  const lib = useAsync('video-library', getVideoLibrary)
  const group = lib.data && findGroup(lib.data, groupId)
  const index = group ? group.videos.findIndex((v) => v.id === videoId) : -1
  const video = group?.videos[index]
  const groupLabel = group && (group.id === CAREERS ? l(group.title) : group.id)

  return (
    <div className="flex flex-col gap-4">
      <BackLink to={`/videos/${groupId}`} label={groupLabel ?? t('videos.title')} />
      {!lib.data ? (
        <LoadState loading={lib.loading} />
      ) : !group || !video ? (
        <p className="rounded-2xl bg-card p-6 text-center text-muted">{t('videos.notFound')}</p>
      ) : (
        <>
          <div className="mx-auto w-full max-w-[min(100%,calc(70svh*9/16))] overflow-hidden rounded-3xl bg-black">
            <video
              key={video.id}
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={l(video.title)}
              className="aspect-[9/16] w-full"
            >
              <track kind="captions" srcLang="mn" label="Монгол" src={video.captions} />
            </video>
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            {video.number}. {l(video.title)}
          </h1>

          <nav aria-label={t('videos.moreVideos')} className="grid grid-cols-2 gap-3">
            <StepLink group={group.id} video={group.videos[index - 1]} dir="prev" />
            <StepLink group={group.id} video={group.videos[index + 1]} dir="next" />
          </nav>

          {video.transcript && (
            <details className="rounded-2xl border border-line bg-card p-4">
              <summary className="cursor-pointer font-semibold">{t('videos.transcript')}</summary>
              <p className="mt-2 leading-relaxed text-muted">{video.transcript}</p>
            </details>
          )}
        </>
      )}
    </div>
  )
}

function StepLink({ group, video, dir }: { group: string; video?: Video; dir: 'prev' | 'next' }) {
  const { t } = useTranslation()
  const l = useLocalized()
  if (!video) return <span />
  const next = dir === 'next'
  return (
    <Link
      to={`/videos/${group}/${video.id}`}
      className={`flex min-h-14 items-center gap-2 rounded-2xl border border-line bg-card px-3 py-2 transition hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${next ? 'flex-row-reverse text-right' : ''}`}
    >
      <ChevronIcon className={`shrink-0 text-accent ${next ? '' : 'rotate-180'}`} />
      <span className="min-w-0">
        <span className="block text-xs text-muted">{t(`videos.${dir}`)}</span>
        <span className="block truncate text-sm font-semibold">{l(video.title)}</span>
      </span>
    </Link>
  )
}
