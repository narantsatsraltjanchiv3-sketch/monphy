import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ChevronIcon, ShieldIcon } from '../components/icons'
import { LanguageSwitch } from '../components/LanguageSwitch'

const SECTIONS = ['who', 'google', 'gemini', 'ai', 'data', 'help'] as const

/** "For students under 18 and their parents" — public, readable before sign-in. */
export function SafetyScreen() {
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
        <h1 className="mt-3 text-3xl font-bold tracking-tight">{t('safety.title')}</h1>
        <p className="mt-2 text-lg text-muted">{t('safety.intro')}</p>
        {SECTIONS.map((k) => (
          <section key={k} className="mt-6">
            <h2 className="text-xl font-semibold">{t(`safety.${k}.title`)}</h2>
            <p className="mt-2 leading-relaxed whitespace-pre-line">{t(`safety.${k}.text`)}</p>
          </section>
        ))}
      </main>
    </div>
  )
}
