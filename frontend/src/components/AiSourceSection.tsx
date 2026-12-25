import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { AiSource } from '../ai/engine'
import { useAi } from '../ai/useAi'
import { useGemini } from '../gemini/useGemini'
import { hasQuestionLimit, isMonthly, questionsLeft, useUsage } from '../lib/usage'

/** Settings → which AI answers: MonPhy AI (default, daily limit) or the student's own key. */
export function AiSourceSection() {
  const { t } = useTranslation()
  const ai = useAi()
  const gemini = useGemini()
  const usage = useUsage(ai.monphyAvailable)
  if (!ai.monphyAvailable) return null
  const ownConnected = gemini.status === 'connected'

  const option = (source: AiSource, title: string, hint: string) => (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 ${ai.choice === source ? 'border-accent bg-accent/5' : 'border-line bg-surface'}`}
    >
      <input
        type="radio"
        name="ai-source"
        className="mt-1 h-4 w-4 accent-[var(--color-accent-fill)]"
        checked={ai.choice === source}
        onChange={() => ai.choose(source)}
      />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-muted">{hint}</span>
      </span>
    </label>
  )

  return (
    <section
      aria-labelledby="ai-source-title"
      className="mt-4 rounded-3xl border border-line bg-card p-5"
    >
      <h2 id="ai-source-title" className="font-semibold">
        {t('ai.sectionTitle')}
      </h2>
      <fieldset className="mt-3 flex flex-col gap-2">
        <legend className="sr-only">{t('ai.sectionTitle')}</legend>
        {option(
          'monphy',
          t('ai.sourceMonphy'),
          usage
            ? hasQuestionLimit(usage)
              ? t(isMonthly(usage) ? 'ai.sourceMonphyUsageMonthly' : 'ai.sourceMonphyUsage', {
                  plan: t(`plans.names.${usage.plan}`),
                  left: questionsLeft(usage),
                  limit: usage.questions.limit,
                })
              : t('ai.sourceMonphyPlan', { plan: t(`plans.names.${usage.plan}`) })
            : t('ai.sourceMonphyHint'),
        )}
        {option(
          'own',
          t('ai.sourceOwn'),
          ownConnected ? t('ai.sourceOwnHint') : t('ai.ownNotConnected'),
        )}
      </fieldset>
      <Link to="/plans" className="mt-3 inline-block font-semibold text-accent underline">
        {t('plans.link')}
      </Link>
    </section>
  )
}
