import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ShieldIcon } from './icons'

/** Short note for students under 18, with a link to the full safety page. */
export function ParentNote({ context }: { context: 'signIn' | 'gemini' }) {
  const { t } = useTranslation()
  return (
    <aside
      aria-label={t('safety.noteLabel')}
      className="flex gap-3 rounded-2xl border border-line bg-card p-4 text-left text-sm"
    >
      <ShieldIcon className="mt-0.5 shrink-0 text-accent" width={22} height={22} />
      <p>
        {t(context === 'signIn' ? 'safety.noteSignIn' : 'safety.noteGemini')}{' '}
        <Link
          to="/safety"
          className="font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t('safety.readMore')}
        </Link>
      </p>
    </aside>
  )
}
