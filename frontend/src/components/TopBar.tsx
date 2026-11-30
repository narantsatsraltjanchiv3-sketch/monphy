import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'

export function TopBar() {
  const { t } = useTranslation()
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link
          to="/home"
          className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Logo size={28} />
          <span className="text-lg font-bold tracking-tight">{t('app.name')}</span>
        </Link>
        <LanguageSwitch />
      </div>
    </header>
  )
}
