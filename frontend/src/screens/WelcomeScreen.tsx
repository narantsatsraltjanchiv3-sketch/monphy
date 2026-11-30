import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { GoogleIcon } from '../components/icons'
import { LanguageSwitch } from '../components/LanguageSwitch'
import { Logo } from '../components/Logo'

export function WelcomeScreen() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-svh flex-col bg-white px-5 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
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
        {/* TODO(Prompt 4): replace with real Google sign-in. For now it opens Home. */}
        <Button
          variant="secondary"
          fullWidth
          icon={<GoogleIcon />}
          onClick={() => navigate('/home')}
        >
          {t('welcome.google')}
        </Button>
      </div>
    </div>
  )
}
