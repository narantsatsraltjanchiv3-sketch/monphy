import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { chromeIntentUrl, isAndroid } from '../lib/inAppBrowser'
import { Button } from './Button'

/** Shown instead of the Google button inside Messenger, Facebook, Instagram… (see lib/inAppBrowser.ts). */
export function OpenInBrowserNotice() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const android = isAndroid()
  const address = `${window.location.origin}/`

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      // Some in-app browsers block copying: the address is on screen and can be selected by hand
    }
  }

  return (
    <section className="mt-6 w-full rounded-2xl border border-accent/30 bg-accent/5 p-4 text-center">
      <h2 className="text-lg font-bold text-balance text-ink">
        {t(android ? 'openInBrowser.titleAndroid' : 'openInBrowser.titleIos')}
      </h2>
      <p className="mt-2 text-balance text-muted">{t('openInBrowser.why')}</p>
      {android && (
        <a
          href={chromeIntentUrl(address)}
          className="mt-4 flex min-h-12 w-full items-center justify-center rounded-2xl bg-accent-fill px-5 font-semibold text-white hover:bg-accent-dark"
        >
          {t('openInBrowser.openChrome')}
        </a>
      )}
      <p className="mt-4 text-balance text-ink">
        {t(android ? 'openInBrowser.stepsAndroid' : 'openInBrowser.stepsIos')}
      </p>
      <p className="mt-3 text-sm break-all text-muted select-all">{address}</p>
      <Button variant="secondary" className="mt-3" onClick={copy}>
        {t(copied ? 'openInBrowser.copied' : 'openInBrowser.copy')}
      </Button>
    </section>
  )
}
