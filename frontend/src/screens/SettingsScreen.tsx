import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { AiSourceSection } from '../components/AiSourceSection'
import { Button } from '../components/Button'
import { DeleteAccountSection } from '../components/DeleteAccountSection'
import { InstallAppSection } from '../components/InstallAppSection'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { ThemeSwitch } from '../components/ThemeSwitch'
import { useGemini } from '../gemini/useGemini'
import { CONTACT_EMAIL, mailTo } from '../lib/contact'

export function SettingsScreen() {
  const { t } = useTranslation()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const { status: geminiStatus } = useGemini()
  const [photoFailed, setPhotoFailed] = useState(false)

  if (!user) return null

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">{t('nav.settings')}</h1>

      <section className="mt-6 flex items-center gap-4 rounded-3xl border border-line bg-card p-5">
        {user.picture && !photoFailed ? (
          <img
            src={user.picture}
            alt=""
            width={56}
            height={56}
            referrerPolicy="no-referrer"
            onError={() => setPhotoFailed(true)}
            className="h-14 w-14 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-fill text-xl font-bold text-white"
          >
            {user.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm text-muted">{t('auth.signedInAs')}</p>
          <p className="truncate text-lg font-semibold">{user.name}</p>
          <p className="truncate text-muted">{user.email}</p>
        </div>
      </section>

      <section className="mt-4 flex items-center justify-between gap-4 rounded-3xl border border-line bg-card p-5">
        <span className="font-semibold">{t('lang.label')}</span>
        <LanguageSwitch />
      </section>

      <section className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-card p-5">
        <span className="font-semibold">{t('theme.label')}</span>
        <ThemeSwitch />
      </section>

      <InstallAppSection />

      <AiSourceSection />

      <Link
        to="/connect-gemini"
        className="mt-4 flex items-center justify-between gap-4 rounded-3xl border border-line bg-card p-5 hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span>
          <span className="block font-semibold">{t('gemini.settingsRow')}</span>
          <span
            className={`block text-sm ${geminiStatus === 'connected' ? 'text-green-700 dark:text-green-400' : 'text-muted'}`}
          >
            {t(
              geminiStatus === 'connected' ? 'gemini.statusConnected' : 'gemini.statusNotConnected',
            )}
          </span>
        </span>
        <span className="font-semibold text-accent">
          {t(geminiStatus === 'connected' ? 'gemini.manage' : 'gemini.connect')}
        </span>
      </Link>

      <a
        href={mailTo(t('contact.reportSubject'), t('contact.reportBody'))}
        className="mt-4 block rounded-3xl border border-line bg-card p-5 hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span className="block font-semibold">{t('contact.report')}</span>
        <span className="block text-sm break-all text-muted">{CONTACT_EMAIL}</span>
      </a>

      <p className="mt-6 text-sm text-muted">{t('gemini.signOutNote')}</p>
      <Button
        variant="secondary"
        fullWidth
        className="mt-2"
        onClick={() => {
          signOut()
          navigate('/welcome', { replace: true })
        }}
      >
        {t('auth.signOut')}
      </Button>

      <DeleteAccountSection />

      <p className="mt-6 text-center">
        <Link
          to="/privacy"
          className="font-medium text-muted underline underline-offset-4 hover:text-ink"
        >
          {t('privacyPage.link')}
        </Link>
      </p>
    </div>
  )
}
