import { useTranslation } from 'react-i18next'
import { useOnline } from '../lib/useOnline'

/** Small note at the top when there is no internet. */
export function OfflineBanner() {
  const { t } = useTranslation()
  const online = useOnline()
  if (online) return null
  return (
    <p
      role="status"
      className="mb-4 rounded-2xl bg-amber-50 px-4 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
    >
      {t('offline.banner')}
    </p>
  )
}
