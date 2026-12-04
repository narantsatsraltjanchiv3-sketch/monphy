import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Logo } from '../components/Logo'
import { prefersReducedMotion } from '../lib/motion'

export const SPLASH_VISIBLE_MS = 1600
export const SPLASH_FADE_MS = 400

/** White full-screen splash: logo, name, thin red loader. ~2 s, then fades out. */
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation()
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const reduce = prefersReducedMotion()
    const fadeMs = reduce ? 0 : SPLASH_FADE_MS
    const t1 = setTimeout(() => setFading(true), SPLASH_VISIBLE_MS)
    const t2 = setTimeout(onDone, SPLASH_VISIBLE_MS + fadeMs)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [onDone])

  return (
    <div
      role="status"
      aria-label={t('app.loading')}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-surface transition-opacity duration-[400ms] ${fading ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <Logo size={112} />
      <p className="mt-5 text-3xl font-bold tracking-tight">{t('app.name')}</p>
      <div className="absolute inset-x-0 bottom-[calc(3rem+env(safe-area-inset-bottom))] mx-auto h-0.5 w-40 overflow-hidden rounded-full bg-line">
        <div className="animate-loader h-full w-full bg-accent-fill" />
      </div>
    </div>
  )
}
