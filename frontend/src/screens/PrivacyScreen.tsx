import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronIcon, ShieldIcon } from '../components/icons'
import { LanguageSwitch } from '../components/LanguageSwitch'

const SECTIONS = ['device', 'server', 'ai', 'share', 'kids', 'delete', 'changes'] as const

/** Contact address on the privacy page: set VITE_CONTACT_EMAIL when building. */
const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? '').trim()

/** Privacy policy: public, readable before sign-in (Google sign-in and app stores link to it). */
export function PrivacyScreen() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <div className="min-h-svh bg-surface px-4 pt-[env(safe-area-inset-top)] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-3xl items-center justify-between py-4">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
          className="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-xl px-2 font-medium text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        >
          <ChevronIcon className="rotate-180" width={20} height={20} />
          {t('common.back')}
        </button>
        <LanguageSwitch />
      </div>
      <main className="mx-auto max-w-3xl">
        <ShieldIcon className="text-accent" width={40} height={40} />
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{t('privacyPage.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('privacyPage.updated')}</p>
        <p className="mt-3 text-lg text-muted">{t('privacyPage.intro')}</p>
        {SECTIONS.map((k) => (
          <section key={k} className="mt-6">
            <h2 className="text-xl font-semibold">{t(`privacyPage.sections.${k}.title`)}</h2>
            <p className="mt-2 leading-relaxed whitespace-pre-line">
              {t(`privacyPage.sections.${k}.text`)}
            </p>
            {k === 'kids' && (
              <Link
                to="/safety"
                className="mt-2 inline-block font-semibold text-accent underline underline-offset-4"
              >
                {t('safety.title')}
              </Link>
            )}
          </section>
        ))}
        <p className="mt-8 rounded-2xl bg-card p-4">
          {contactEmail ? (
            <>
              {t('privacyPage.contact', { email: '' })}
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-accent underline underline-offset-4"
              >
                {contactEmail}
              </a>
            </>
          ) : (
            t('privacyPage.contactNoEmail')
          )}
        </p>
      </main>
    </div>
  )
}
