import { useTranslation } from 'react-i18next'

/** Temporary page for sections built in later prompts. */
export function ComingSoonScreen({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation()
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{t(titleKey)}</h1>
      <div className="mt-6 rounded-3xl border border-dashed border-line bg-card p-8 text-center text-muted">
        {t('common.comingSoon')}
      </div>
    </div>
  )
}
