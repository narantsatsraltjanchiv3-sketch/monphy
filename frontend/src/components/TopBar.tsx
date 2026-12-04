import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../auth/useAuth'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'

export function TopBar() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface/90 pt-[env(safe-area-inset-top)] backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-3 px-4">
        <Link
          to="/home"
          className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Logo size={28} />
          <span className="text-lg font-bold tracking-tight">{t('app.name')}</span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          {user && (
            <Link
              to="/settings"
              aria-label={t('nav.settings')}
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {user.picture && !photoFailed ? (
                <img
                  src={user.picture}
                  alt=""
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-fill font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
