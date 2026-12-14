import { useTranslation } from 'react-i18next'

/** Shown while the video list loads, or when it could not be loaded. */
export function LoadState({ loading }: { loading: boolean }) {
  const { t } = useTranslation()
  return loading ? (
    <p className="text-muted" role="status">
      {t('videos.loading')}
    </p>
  ) : (
    <p className="rounded-2xl bg-card p-6 text-center text-muted" role="alert">
      {t('videos.loadFailed')}
    </p>
  )
}
