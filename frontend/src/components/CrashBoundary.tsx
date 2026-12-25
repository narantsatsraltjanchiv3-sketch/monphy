import { Component, type ReactNode } from 'react'
import i18n from '../i18n'
import { CONTACT_EMAIL, mailTo } from '../lib/contact'
import { Button } from './Button'
import { Logo } from './Logo'

/** What the student can send us: the error and the page, nothing personal (they see it before sending). */
const details = (error: unknown) =>
  `${error instanceof Error ? `${error.name}: ${error.message}` : String(error)}`.slice(0, 300) +
  `\n${window.location.pathname}`

/** If a screen breaks, React removes the whole app (a white page). Show a way out instead. */
export class CrashBoundary extends Component<{ children: ReactNode }, { error: unknown }> {
  state = { error: null as unknown }

  static getDerivedStateFromError(error: unknown) {
    return { error: error ?? new Error('unknown') }
  }

  render() {
    if (this.state.error === null) return this.props.children
    const t = i18n.t.bind(i18n)
    return (
      <main
        role="alert"
        className="flex min-h-svh flex-col items-center justify-center bg-surface px-6 py-10 text-center text-ink"
      >
        <Logo size={88} />
        <h1 className="mt-6 text-2xl font-bold tracking-tight">{t('crash.title')}</h1>
        <p className="mt-2 max-w-sm text-muted">{t('crash.text')}</p>
        <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
          <Button fullWidth onClick={() => window.location.reload()}>
            {t('crash.reload')}
          </Button>
          {/* A full page load, not a router link: the router is part of what broke */}
          <Button variant="secondary" fullWidth onClick={() => window.location.assign('/')}>
            {t('crash.home')}
          </Button>
        </div>
        <p className="mt-8 text-sm text-muted">{t('crash.again')}</p>
        <a
          href={mailTo(
            t('contact.reportSubject'),
            `${t('contact.reportBody')}\n---\n${details(this.state.error)}`,
          )}
          className="mt-1 inline-flex min-h-11 items-center font-semibold break-all text-accent underline underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>
      </main>
    )
  }
}
