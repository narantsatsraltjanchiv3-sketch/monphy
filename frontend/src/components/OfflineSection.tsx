import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getAllImages } from '../content/imageRepo'
import {
  clearOffline,
  countSaved,
  isCacheableImage,
  offlineSupported,
  saveForOffline,
  storageUsed,
} from '../lib/offline'
import { useOnline } from '../lib/useOnline'
import { Button } from './Button'

const mb = (bytes: number) => Math.max(0.1, Math.round(bytes / 1e5) / 10)

/** Settings → Offline mode: save every poster on this device, or remove them. */
export function OfflineSection() {
  const { t, i18n } = useTranslation()
  const dec = i18n.resolvedLanguage === 'en' ? '.' : ','
  const online = useOnline()
  const [urls, setUrls] = useState<string[]>([])
  const [saved, setSaved] = useState(0)
  const [used, setUsed] = useState<number | null>(null)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const supported = offlineSupported()

  const refresh = useCallback(async (list: string[]) => {
    setSaved(await countSaved(list))
    setUsed(await storageUsed())
  }, [])

  useEffect(() => {
    if (!supported) return
    let alive = true
    void getAllImages().then((items) => {
      if (!alive) return
      const list = [...new Set(items.map((i) => i.src).filter(isCacheableImage))]
      setUrls(list)
      void refresh(list)
    })
    return () => {
      alive = false
    }
  }, [supported, refresh])

  const download = async () => {
    setMessage(null)
    setProgress({ done: 0, total: urls.length })
    try {
      const r = await saveForOffline(urls, (done, total) => setProgress({ done, total }))
      setMessage(r.failed ? t('offline.someFailed', { count: r.failed }) : t('offline.done'))
    } catch {
      setMessage(t('offline.failed'))
    } finally {
      setProgress(null)
      await refresh(urls)
    }
  }

  const remove = async () => {
    await clearOffline()
    setMessage(t('offline.removed'))
    await refresh(urls)
  }

  const all = urls.length > 0 && saved >= urls.length

  return (
    <section
      aria-labelledby="offline-title"
      className="mt-4 rounded-3xl border border-line bg-card p-5"
    >
      <h2 id="offline-title" className="font-semibold">
        {t('offline.title')}
      </h2>
      <p className="mt-1 text-sm text-muted">{t('offline.about')}</p>

      {!supported ? (
        <p className="mt-3 text-sm">{t('offline.unsupported')}</p>
      ) : (
        <>
          <p className="mt-3 font-medium" aria-live="polite">
            {progress
              ? t('offline.progress', { done: progress.done, total: progress.total })
              : t('offline.status', { saved, total: urls.length })}
            {!progress && used !== null && used > 0 && (
              <span className="text-muted">
                {' '}
                · {t('offline.used', { mb: String(mb(used)).replace('.', dec) })}
              </span>
            )}
          </p>
          {progress && (
            <div
              role="progressbar"
              aria-label={t('offline.title')}
              aria-valuemin={0}
              aria-valuemax={progress.total}
              aria-valuenow={progress.done}
              className="mt-2 h-2 overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full bg-accent-fill transition-[width]"
                style={{ width: `${(progress.done / Math.max(1, progress.total)) * 100}%` }}
              />
            </div>
          )}
          {message && <p className="mt-2 text-sm">{message}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              disabled={!!progress || !online || all || urls.length === 0}
              onClick={() => void download()}
            >
              {all ? t('offline.allSaved') : t('offline.save')}
            </Button>
            {saved > 0 && !progress && (
              <Button variant="secondary" onClick={() => void remove()}>
                {t('offline.remove')}
              </Button>
            )}
          </div>
          {!online && <p className="mt-2 text-sm text-muted">{t('offline.needInternet')}</p>}
        </>
      )}
    </section>
  )
}
