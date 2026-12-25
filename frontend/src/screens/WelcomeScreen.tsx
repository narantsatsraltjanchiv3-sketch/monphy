import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { GoogleSignInButton } from '../components/GoogleSignInButton'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { Logo } from '../components/Logo'
import { OpenInBrowserNotice } from '../components/OpenInBrowserNotice'
import { clearAccountDeleted, wasAccountJustDeleted } from '../lib/account'
import { isInAppBrowser } from '../lib/inAppBrowser'

export function WelcomeScreen() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/home'
  const [accountDeleted] = useState(wasAccountJustDeleted)
  useEffect(clearAccountDeleted, [])

  if (user) return <Navigate to={from} replace />

  return (
    <div className="flex min-h-svh flex-col bg-surface px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-end py-4">
        <LanguageSwitch />
      </div>

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center text-center">
        <Logo size={88} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-balance">
          {t('welcome.title')}
        </h1>
        <p className="mt-3 text-xl font-medium text-balance text-accent">{t('app.tagline')}</p>
        <p className="mt-3 text-balance text-muted">{t('welcome.subtitle')}</p>
      </main>

      <div className="mx-auto w-full max-w-sm pb-10">
        {accountDeleted && (
          <p
            role="status"
            className="mb-4 rounded-2xl bg-card p-4 text-center font-semibold text-green-700 dark:text-green-400"
          >
            {t('account.deleted')}
          </p>
        )}
        {isInAppBrowser() ? (
          <OpenInBrowserNotice />
        ) : (
          <GoogleSignInButton onSuccess={() => navigate(from, { replace: true })} />
        )}
        <p className="mt-4 text-center text-sm text-balance text-muted">
          {t('auth.privacyNote')}{' '}
          <Link to="/privacy" className="font-medium underline underline-offset-4 hover:text-ink">
            {t('privacyPage.link')}
          </Link>
        </p>
      </div>
    </div>
  )
}
