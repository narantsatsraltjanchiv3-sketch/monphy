import { useTranslation } from 'react-i18next'
import { type ThemePref, useTheme } from '../lib/theme'

const PREFS: ThemePref[] = ['system', 'light', 'dark']

/** Appearance: follow the device, always light, or always dark. */
export function ThemeSwitch() {
  const { t } = useTranslation()
  const { pref, setPref } = useTheme()
  return (
    <div
      role="group"
      aria-label={t('theme.label')}
      className="inline-flex rounded-full border border-line bg-surface p-1"
    >
      {PREFS.map((p) => (
        <button
          key={p}
          type="button"
          aria-pressed={pref === p}
          onClick={() => setPref(p)}
          className={`min-h-9 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent ${pref === p ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
        >
          {t(`theme.${p}`)}
        </button>
      ))}
    </div>
  )
}
