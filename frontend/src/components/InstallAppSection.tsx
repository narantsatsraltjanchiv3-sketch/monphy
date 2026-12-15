import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  canPromptInstall,
  isInstalled,
  isIos,
  onInstallChange,
  promptInstall,
} from '../lib/install'
import { Button } from './Button'

/** Settings → Install the app: puts MonPhy on the phone's home screen (no Play Store / App Store). */
export function InstallAppSection() {
  const { t } = useTranslation()
  const [canPrompt, setCanPrompt] = useState(canPromptInstall)
  const [installed, setInstalled] = useState(isInstalled)

  useEffect(
    () =>
      onInstallChange(() => {
        setCanPrompt(canPromptInstall())
        setInstalled(isInstalled())
      }),
    [],
  )

  return (
    <section className="mt-4 rounded-3xl border border-line bg-card p-5">
      <h2 className="text-lg font-semibold">{t('install.title')}</h2>
      {installed ? (
        <p className="mt-2 font-semibold text-green-700 dark:text-green-400">
          ✓ {t('install.installed')}
        </p>
      ) : (
        <>
          <p className="mt-2 text-muted">{t('install.about')}</p>
          {canPrompt ? (
            <Button
              className="mt-4"
              onClick={async () => {
                if (await promptInstall()) setInstalled(true)
              }}
            >
              {t('install.button')}
            </Button>
          ) : (
            <p className="mt-4 rounded-2xl bg-surface p-4 font-medium">
              {t(isIos() ? 'install.iosSteps' : 'install.otherSteps')}
            </p>
          )}
        </>
      )}
    </section>
  )
}
