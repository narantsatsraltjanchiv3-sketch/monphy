import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { deleteAccount, markAccountDeleted } from '../lib/account'
import { ApiError } from '../lib/api'
import { useOnline } from '../lib/useOnline'
import { Button } from './Button'

/** Settings → Delete my account: asks once more, then deletes server and device data and signs out. */
export function DeleteAccountSection() {
  const { t } = useTranslation()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const online = useOnline()
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!user) return null

  const run = async () => {
    setBusy(true)
    setError(null)
    try {
      await deleteAccount(user.email)
      markAccountDeleted() // the welcome screen says "deleted" once
      signOut()
      navigate('/welcome', { replace: true })
    } catch (e) {
      setError(
        t(e instanceof ApiError && e.status === 401 ? 'account.signInAgain' : 'account.failed'),
      )
      setBusy(false)
    }
  }

  return (
    <section className="mt-8 rounded-3xl border border-line p-5">
      <h2 className="text-lg font-semibold">{t('account.title')}</h2>
      <p className="mt-2 text-muted">{t('account.about')}</p>
      {!confirming ? (
        <Button variant="secondary" className="mt-4" onClick={() => setConfirming(true)}>
          {t('account.delete')}
        </Button>
      ) : (
        <div role="alertdialog" aria-labelledby="delete-confirm" className="mt-4">
          <p id="delete-confirm" className="font-semibold text-accent">
            {t('account.confirm')}
          </p>
          {!online && <p className="mt-2 text-sm text-muted">{t('account.needInternet')}</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={run} disabled={busy || !online}>
              {busy ? t('account.deleting') : t('account.confirmButton')}
            </Button>
            <Button
              variant="secondary"
              disabled={busy}
              onClick={() => {
                setConfirming(false)
                setError(null)
              }}
            >
              {t('account.cancel')}
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-accent">
          {error}
        </p>
      )}
    </section>
  )
}
