import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { Button } from '../../components/Button'
import { ChevronIcon } from '../../components/icons'
import { getAnimationLessons, type Animation } from '../../content/animations'
import { isGrade, type Grade } from '../../content/types'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

/** /images/:grade/animations/:lessonId/:animationId? — one lesson's animations and the player. */
export function AnimationsScreen() {
  const { grade: raw, lessonId = '' } = useParams()
  const grade = Number(raw)
  if (!isGrade(grade)) return <Navigate to="/images" replace />
  return <LessonAnimations grade={grade} lessonId={lessonId} />
}

function LessonAnimations({ grade, lessonId }: { grade: Grade; lessonId: string }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const { animationId } = useParams()
  const lessons = useAsync(`animations:${grade}`, () => getAnimationLessons(grade))
  const lesson = lessons.data?.find((x) => x.id === lessonId)
  const basePath = `/images/${grade}/animations/${lessonId}`

  if (lessons.data && !lesson) return <Navigate to={`/images/${grade}`} replace />

  return (
    <div className="flex flex-col gap-4">
      <BackLink to={`/images/${grade}`} label={t('images.grade', { grade })} />
      {lesson && (
        <>
          <h1 className="text-3xl font-bold tracking-tight">
            <span className="text-muted">{lesson.id}</span> {l(lesson.title)}
          </h1>

          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {lesson.items.map((a, i) => (
              <li key={a.id}>
                <Link
                  to={`${basePath}/${a.id}`}
                  className="group block overflow-hidden rounded-2xl border border-line bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="relative block aspect-[9/16] bg-neutral-900">
                    {a.poster && (
                      <img
                        src={a.poster}
                        alt=""
                        loading={i < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="h-full w-full object-cover transition group-hover:scale-[1.02]"
                      />
                    )}
                    <span
                      aria-hidden
                      className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-black/55 text-white"
                    >
                      <PlayGlyph />
                    </span>
                    {a.duration && (
                      <span className="absolute right-2 bottom-2 rounded-md bg-black/65 px-1.5 py-0.5 text-xs text-white">
                        {t('animations.seconds', { count: Math.round(a.duration) })}
                      </span>
                    )}
                  </span>
                  <span className="block p-3 text-sm leading-snug font-semibold">{l(a.title)}</span>
                </Link>
              </li>
            ))}
          </ul>

          {animationId && (
            <AnimationPlayer items={lesson.items} basePath={basePath} key={animationId} />
          )}
        </>
      )}
    </div>
  )
}

const PlayGlyph = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" />
  </svg>
)

/** Full-screen 9:16 player with Mongolian captions. Esc / × closes, ←/→ go to the neighbours. */
function AnimationPlayer({ items, basePath }: { items: Animation[]; basePath: string }) {
  const { t } = useTranslation()
  const l = useLocalized()
  const navigate = useNavigate()
  const { animationId } = useParams()
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [failed, setFailed] = useState(false)

  const index = items.findIndex((a) => a.id === animationId)
  const item = items[index]
  const prev = index > 0 ? items[index - 1] : undefined
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : undefined

  const close = () => navigate(basePath, { replace: true })
  const go = (target?: Animation) =>
    target && navigate(`${basePath}/${target.id}`, { replace: true })

  useEffect(() => {
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.body.style.overflow = old
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') go(prev)
      else if (e.key === 'ArrowRight') go(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!item) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-surface p-6"
      >
        <p className="text-lg">{t('animations.notFound')}</p>
        <Button variant="secondary" onClick={close}>
          {t('images.back')}
        </Button>
      </div>
    )
  }

  const iconBtn =
    'flex h-11 min-w-11 items-center justify-center rounded-full bg-white/10 px-3 text-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white'
  const sideBtn =
    'absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white shadow hover:bg-black/75 disabled:hidden focus-visible:outline-2 focus-visible:outline-white'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="player-title"
      className="fixed inset-0 z-40 flex flex-col bg-neutral-950 pt-[env(safe-area-inset-top)] text-white"
    >
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          className={iconBtn}
          aria-label={t('animations.close')}
        >
          <span aria-hidden className="text-2xl leading-none">
            ×
          </span>
        </button>
        <span className="text-sm text-white/70" aria-live="polite">
          {t('animations.position', { index: index + 1, total: items.length })}
        </span>
        <span className="w-11" />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2">
        <video
          // The captions file is on the same host as the video, so the track loads without CORS issues
          crossOrigin={/^https?:/.test(item.video) ? 'anonymous' : undefined}
          src={item.video}
          poster={item.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          aria-label={l(item.title)}
          onError={() => setFailed(true)}
          onEnded={() => next && go(next)}
          className="aspect-[9/16] max-h-full max-w-full rounded-2xl bg-black"
        >
          {item.captions && (
            <track
              kind="captions"
              src={item.captions}
              srcLang="mn"
              label={t('animations.captions')}
              default
            />
          )}
        </video>
        <button
          type="button"
          onClick={() => go(prev)}
          disabled={!prev}
          aria-label={t('animations.prev')}
          className={`${sideBtn} left-2`}
        >
          <ChevronIcon className="rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => go(next)}
          disabled={!next}
          aria-label={t('animations.next')}
          className={`${sideBtn} right-2`}
        >
          <ChevronIcon />
        </button>
      </div>

      <div className="max-h-[35svh] overflow-y-auto rounded-t-3xl bg-surface px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-ink">
        <div className="mx-auto max-w-2xl">
          <h2 id="player-title" className="text-xl font-bold">
            {l(item.title)}
          </h2>
          {failed && (
            <p role="alert" className="mt-2 text-sm text-accent">
              {t('animations.failed')}
            </p>
          )}
          {item.narration && (
            <details className="mt-3">
              <summary className="cursor-pointer font-medium text-muted">
                {t('animations.narration')}
              </summary>
              <p className="mt-2 whitespace-pre-line text-muted">{item.narration}</p>
            </details>
          )}
        </div>
      </div>
    </div>
  )
}
