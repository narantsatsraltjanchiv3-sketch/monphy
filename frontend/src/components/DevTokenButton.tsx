import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getIdToken } from '../lib/api'
import { copyText } from '../lib/clipboard'
import { Button } from './Button'

/**
 * DEVELOPMENT BUILD ONLY (never in the production app): copy your Google ID token to test the API with
 * Postman. The token proves who you are for about an hour; never share it or save it in a file.
 */
export function DevTokenButton() {
  const { t } = useTranslation()
  const [state, setState] = useState<'idle' | 'copied' | 'none'>('idle')
  if (!import.meta.env.DEV) return null
  return (
    <section className="mt-4 rounded-3xl border border-dashed border-line p-5">
      <h2 className="font-semibold">{t('dev.tokenTitle')}</h2>
      <p className="mt-1 text-sm text-muted">{t('dev.tokenAbout')}</p>
      <Button
        variant="secondary"
        className="mt-3"
        onClick={() =>
          void getIdToken().then(async (token) =>
            setState(token && (await copyText(token)) ? 'copied' : 'none'),
          )
        }
      >
        {t('dev.tokenCopy')}
      </Button>
      {state !== 'idle' && (
        <p role="status" className="mt-2 text-sm">
          {t(state === 'copied' ? 'dev.tokenCopied' : 'dev.tokenNone')}
        </p>
      )}
    </section>
  )
}
