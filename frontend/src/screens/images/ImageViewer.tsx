import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/Button'
import { ChevronIcon, TeacherIcon } from '../../components/icons'
import { ZoomableImage, type ZoomHandle } from '../../components/ZoomableImage'
import type { ImageItem } from '../../content/types'
import { downloadImage } from '../../lib/download'
import { recordLastOpened } from '../../lib/progressSync'
import { teacherState } from '../../teacher/launch'
import { useLocalized } from '../../lib/useLocalized'

type Props = { items: ImageItem[]; basePath: string }

/** Full-screen viewer over the gallery. Back button / Esc closes it. */
export function ImageViewer({ items, basePath }: Props) {
  const { t } = useTranslation()
  const l = useLocalized()
  const navigate = useNavigate()
  const { imageId } = useParams()
  const zoom = useRef<ZoomHandle>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [scale, setScale] = useState(1)
  const [downloadState, setDownloadState] = useState<'idle' | 'busy' | 'failed'>('idle')

  const index = items.findIndex((i) => i.id === imageId)
  const item = items[index]
  const prev = index > 0 ? items[index - 1] : undefined
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : undefined

  const close = () => navigate(basePath, { replace: true })
  const go = (target?: ImageItem) => {
    if (!target) return
    setScale(1)
    setDownloadState('idle')
    navigate(`${basePath}/${target.id}`, { replace: true })
  }

  // Lock page scroll and focus the dialog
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
      else if (e.key === '+' || e.key === '=') zoom.current?.zoomIn()
      else if (e.key === '-') zoom.current?.zoomOut()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const itemId = item?.id
  useEffect(() => {
    if (itemId) recordLastOpened('image', itemId)
  }, [itemId])

  if (!item) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-surface p-6"
      >
        <p className="text-lg">{t('images.notFound')}</p>
        <Button variant="secondary" onClick={close}>
          {t('images.back')}
        </Button>
      </div>
    )
  }

  const iconBtn =
    'flex h-11 min-w-11 items-center justify-center rounded-full bg-white/10 px-3 text-white hover:bg-white/20 disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-white'

  const sideBtn =
    'absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white shadow hover:bg-black/75 disabled:hidden focus-visible:outline-2 focus-visible:outline-white'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-title"
      className="fixed inset-0 z-40 flex flex-col bg-neutral-950 pt-[env(safe-area-inset-top)] text-white"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          className={iconBtn}
          aria-label={t('images.viewer.close')}
        >
          <span aria-hidden className="text-2xl leading-none">
            ×
          </span>
        </button>
        <span className="text-sm text-white/70" aria-live="polite">
          {t('images.viewer.position', { index: index + 1, total: items.length })}
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            className={iconBtn}
            onClick={() => zoom.current?.zoomOut()}
            disabled={scale <= 1}
            aria-label={t('images.viewer.zoomOut')}
          >
            −
          </button>
          <button
            type="button"
            className={iconBtn}
            onClick={() => zoom.current?.zoomIn()}
            disabled={scale >= 5}
            aria-label={t('images.viewer.zoomIn')}
          >
            +
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="relative min-h-0 flex-1">
        <ZoomableImage
          key={item.id}
          ref={zoom}
          src={item.src}
          srcSet={item.srcSet}
          alt={l(item.title)}
          width={item.width}
          height={item.height}
          onScaleChange={setScale}
        />
        {scale === 1 && (
          <>
            <button
              type="button"
              onClick={() => go(prev)}
              disabled={!prev}
              aria-label={t('images.viewer.prev')}
              className={`${sideBtn} left-2`}
            >
              <ChevronIcon className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(next)}
              disabled={!next}
              aria-label={t('images.viewer.next')}
              className={`${sideBtn} right-2`}
            >
              <ChevronIcon />
            </button>
          </>
        )}
      </div>

      {/* Info panel */}
      <div className="max-h-[45svh] overflow-y-auto rounded-t-3xl bg-surface px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-ink">
        <div className="mx-auto max-w-2xl">
          <h2 id="viewer-title" className="text-xl font-bold">
            {l(item.title)}
          </h2>
          <p className="mt-2 text-muted">{l(item.description)}</p>
          <p className="mt-2 text-xs text-muted">{t('images.viewer.zoomHint')}</p>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Button
              variant="secondary"
              disabled={downloadState === 'busy'}
              onClick={async () => {
                setDownloadState('busy')
                try {
                  await downloadImage(item)
                  setDownloadState('idle')
                } catch {
                  setDownloadState('failed')
                }
              }}
            >
              {t(downloadState === 'busy' ? 'images.viewer.downloading' : 'images.viewer.download')}
            </Button>
            <Button
              variant="secondary"
              icon={<TeacherIcon />}
              aria-describedby="ask-soon"
              onClick={() =>
                navigate('/teacher', { state: teacherState({ kind: 'image', imageId: item.id }) })
              }
            >
              {t('images.viewer.askTeacher')}
            </Button>
          </div>
          <p id="ask-soon" className="mt-2 text-center text-sm text-muted sm:text-right">
            {t('images.viewer.looksWrong')}
          </p>
          {downloadState === 'failed' && (
            <p role="alert" className="mt-2 text-sm text-accent">
              {t('images.viewer.downloadFailed')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
