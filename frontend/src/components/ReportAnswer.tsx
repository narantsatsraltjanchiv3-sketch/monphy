import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ApiError, apiRequest } from '../lib/api'
import { useOnline } from '../lib/useOnline'
import type { AnswerStyle, TeacherGrade } from '../teacher/prompt'
import { Button } from './Button'

const REASONS = ['wrong', 'unclear', 'language'] as const
type Reason = (typeof REASONS)[number]

export type ReportContent = {
  grade: TeacherGrade
  style: AnswerStyle
  /** The question had a photo. Only this fact is sent, never the photo. */
  photo: boolean
  question: string
  answer: string
}

/**
 * "Report a mistake" under an AI answer. Nothing is sent until the student picks a reason and agrees.
 * Server side: backend/src/cf/reports.ts (no name, email, ID or photo; deleted after 90 days).
 */
export function ReportAnswer({
  content,
  sent,
  onSent,
}: {
  content: ReportContent
  sent: boolean
  onSent: () => void
}) {
  const { t } = useTranslation()
  const online = useOnline()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState<Reason | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (sent) {
    return (
      <p role="status" className="mt-3 text-sm text-muted">
        ✓ {t('teacher.report.sent')}
      </p>
    )
  }
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 inline-flex min-h-9 items-center rounded-full border border-line px-3 text-sm font-medium text-muted hover:border-neutral-400 hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
      >
        {t('teacher.report.open')}
      </button>
    )
  }

  const send = async () => {
    if (!reason) return
    setBusy(true)
    setError(null)
    try {
      await apiRequest('/report', { method: 'POST', body: { reason, ...content } })
      onSent()
    } catch (e) {
      const limit = e instanceof ApiError && e.status === 429
      setError(t(limit ? 'teacher.report.limit' : 'teacher.report.failed'))
      setBusy(false)
    }
  }

  return (
    <div
      role="group"
      aria-label={t('teacher.report.title')}
      className="mt-3 rounded-2xl border border-line bg-card p-3"
    >
      <p className="font-semibold">{t('teacher.report.title')}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {REASONS.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={reason === r}
            onClick={() => setReason(r)}
            className={`min-h-10 rounded-full border px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent ${reason === r ? 'border-accent bg-accent/10 text-accent' : 'border-line bg-surface hover:border-neutral-400'}`}
          >
            {t(`teacher.report.reasons.${r}`)}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">{t('teacher.report.about')}</p>
      {!online && <p className="mt-2 text-sm text-accent">{t('teacher.report.offline')}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        <Button className="min-h-10" disabled={!reason || busy || !online} onClick={send}>
          {busy ? t('teacher.report.sending') : t('teacher.report.send')}
        </Button>
        <Button
          variant="secondary"
          className="min-h-10"
          disabled={busy}
          onClick={() => {
            setOpen(false)
            setReason(null)
            setError(null)
          }}
        >
          {t('teacher.cancel')}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  )
}
