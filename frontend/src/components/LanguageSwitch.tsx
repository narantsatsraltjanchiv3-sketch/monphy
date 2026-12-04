import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n'

/** МН / EN segmented switch. The choice is saved in localStorage by i18next. */
export function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const current = i18n.resolvedLanguage
  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className="inline-flex rounded-full border border-line bg-surface p-1"
    >
      {LANGUAGES.map((lng) => {
        const active = current === lng
        return (
          <button
            key={lng}
            type="button"
            lang={lng}
            aria-pressed={active}
            title={t(`lang.${lng}Full`)}
            onClick={() => void i18n.changeLanguage(lng)}
            className={`min-h-9 min-w-11 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent ${active ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
          >
            {t(`lang.${lng}`)}
          </button>
        )
      })}
    </div>
  )
}
