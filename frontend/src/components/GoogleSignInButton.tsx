import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../auth/useAuth'
import { getGoogleClientId, loadGoogleIdentity, profileFromCredential } from '../auth/google'
import { Button } from './Button'

type Status = 'loading' | 'ready' | 'signing-in' | 'error'
type ErrorKey = 'auth.errors.network' | 'auth.errors.failed'

/** Official "Sign in with Google" button (Google Identity Services). */
export function GoogleSignInButton({ onSuccess }: { onSuccess: () => void }) {
  const { t, i18n } = useTranslation()
  const { signIn } = useAuth()
  const holder = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState<ErrorKey | null>(null)
  const [attempt, setAttempt] = useState(0)
  const clientId = getGoogleClientId()

  // Keep the latest callbacks without re-initialising Google every render
  const handlers = useRef({ signIn, onSuccess })
  useLayoutEffect(() => {
    handlers.current = { signIn, onSuccess }
  })

  useEffect(() => {
    if (!clientId) return
    let cancelled = false

    loadGoogleIdentity()
      .then(() => {
        if (cancelled || !holder.current || !window.google) return
        window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          use_fedcm_for_button: true,
          callback: ({ credential }) => {
            setStatus('signing-in')
            try {
              const { profile, expiresAt } = profileFromCredential(credential, clientId)
              handlers.current.signIn(profile, credential, expiresAt)
              handlers.current.onSuccess()
            } catch {
              setStatus('error')
              setError('auth.errors.failed')
            }
          },
        })
        holder.current.innerHTML = ''
        window.google.accounts.id.renderButton(holder.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          logo_alignment: 'center',
          width: Math.min(holder.current.offsetWidth || 320, 400),
          locale: i18n.resolvedLanguage === 'en' ? 'en' : 'mn',
        })
        setStatus('ready')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('error')
        setError('auth.errors.network')
      })

    return () => {
      cancelled = true
    }
  }, [clientId, i18n.resolvedLanguage, attempt])

  if (!clientId) {
    return (
      <div
        role="alert"
        className="w-full rounded-2xl border border-accent/30 bg-accent/5 p-4 text-center"
      >
        <p className="text-ink">{t('auth.errors.config')}</p>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      {/* scheme-light: Google's button is a light page in an iframe. Inside a dark page the browser would
          paint a white box behind it. */}
      <div
        ref={holder}
        className={`flex min-h-11 w-full justify-center scheme-light ${status === 'ready' ? '' : 'hidden'}`}
        data-testid="google-button"
      />

      {(status === 'loading' || status === 'signing-in') && (
        <div role="status" className="flex min-h-12 items-center gap-3 text-muted">
          <span
            className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent"
            aria-hidden
          />
          {t(status === 'loading' ? 'auth.loading' : 'auth.signingIn')}
        </div>
      )}

      {status === 'error' && error && (
        <div
          role="alert"
          className="w-full rounded-2xl border border-accent/30 bg-accent/5 p-4 text-center"
        >
          <p className="text-ink">{t(error)}</p>
          <Button
            variant="secondary"
            className="mt-3"
            onClick={() => {
              setStatus('loading')
              setError(null)
              setAttempt((n) => n + 1)
            }}
          >
            {t('auth.retry')}
          </Button>
        </div>
      )}
    </div>
  )
}
