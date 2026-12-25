import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useAi } from '../ai/useAi'
import { useAuth } from '../auth/useAuth'
import { Button } from '../components/Button'
import { copyText } from '../lib/clipboard'
import { CONTACT_EMAIL, mailTo } from '../lib/contact'
import {
  animationsLeft,
  budgetPercent,
  hasQuestionLimit,
  isMonthly,
  type PlanId,
  PLANS,
  questionsLeft,
  useUsage,
} from '../lib/usage'

/** 2027.01.05 in Mongolian (browsers often lack Mongolian month names), "5 January 2027" in English. */
const dateText = (iso: string, lang: string) => {
  const d = new Date(iso)
  if (lang === 'en')
    return d.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })
  const two = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())}`
}

/** MonPhy AI plans: what each gives, what the student has used, and how to upgrade. */
export function PlansScreen() {
  const { t, i18n } = useTranslation()
  const { user } = useAuth()
  const ai = useAi()
  const usage = useUsage(ai.monphyAvailable)
  const [copied, setCopied] = useState(false)
  const current: PlanId = usage?.plan ?? 'free'

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('plans.title')}</h1>
        <p className="mt-2 text-muted">{t('plans.intro')}</p>
      </div>

      {usage && (
        <section aria-labelledby="plan-now" className="rounded-3xl border border-line bg-card p-5">
          <h2 id="plan-now" className="font-semibold">
            {t('plans.current', { plan: t(`plans.names.${usage.plan}`) })}
          </h2>
          {usage.until && (
            <p className="text-sm text-muted">
              {t('plans.until', { date: dateText(usage.until, i18n.language) })}
            </p>
          )}
          {hasQuestionLimit(usage) && (
            <p className="mt-3">
              {t(isMonthly(usage) ? 'plans.usedMonthly' : 'plans.usedToday', {
                left: questionsLeft(usage),
                limit: usage.questions.limit,
              })}
            </p>
          )}
          {usage.best && usage.best.limit > 0 && (
            <p>
              {t('plans.usedBest', {
                left: Math.max(0, usage.best.limit - usage.best.used),
                limit: usage.best.limit,
              })}
            </p>
          )}
          {usage.animations.limit > 0 && (
            <p>
              {t('plans.usedMonth', {
                left: animationsLeft(usage),
                limit: usage.animations.limit,
              })}
            </p>
          )}
          {budgetPercent(usage) !== null && (
            <div className="mt-3">
              <p className="text-sm font-medium">
                {t('plans.monthUse', { percent: budgetPercent(usage) })}
              </p>
              <div
                role="progressbar"
                aria-label={t('plans.monthUseLabel')}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={budgetPercent(usage) ?? 0}
                className="mt-1 h-2 overflow-hidden rounded-full bg-line"
              >
                <div
                  className="h-full bg-accent-fill"
                  style={{ width: `${budgetPercent(usage)}%` }}
                />
              </div>
              {budgetPercent(usage) === 100 && (
                <p role="status" className="mt-2 text-sm font-medium text-accent">
                  {t('usage.outMonth')}
                </p>
              )}
            </div>
          )}
          <p className="mt-1 text-sm text-muted">{t('plans.resets')}</p>
        </section>
      )}

      <ul className="grid gap-3 sm:grid-cols-3">
        {PLANS.map((p) => {
          const isCurrent = p.id === current
          return (
            <li
              key={p.id}
              aria-current={isCurrent ? 'true' : undefined}
              className={`flex flex-col rounded-3xl border p-5 ${isCurrent ? 'border-accent bg-accent/5' : 'border-line bg-surface'}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-xl font-bold">{t(`plans.names.${p.id}`)}</h2>
                {isCurrent && (
                  <span className="rounded-full bg-accent-fill px-2 py-0.5 text-xs font-semibold text-white">
                    {t('plans.yours')}
                  </span>
                )}
              </div>
              <p className="mt-1 text-2xl font-bold">
                {p.priceMnt === 0
                  ? t('plans.freePrice')
                  : t('plans.price', { price: p.priceMnt.toLocaleString('en-US') })}
              </p>
              <ul className="mt-3 flex flex-col gap-1 text-sm">
                {p.questionsPerDay !== null && (
                  <li>
                    ✓{' '}
                    {t(
                      p.questionPeriod === 'month'
                        ? 'plans.questionsPerMonth'
                        : 'plans.questionsPerDay',
                      { n: p.questionsPerDay },
                    )}
                  </li>
                )}
                <li>
                  {p.bestPerMonth
                    ? `✓ ${t('plans.bestModel', { n: p.bestPerMonth })}`
                    : `· ${t('plans.standardModel')}`}
                </li>
                <li className={p.animationsPerMonth ? '' : 'text-muted'}>
                  {p.animationsPerMonth
                    ? `✓ ${t('plans.animationsPerMonth', { n: p.animationsPerMonth })}`
                    : `– ${t('plans.noAnimations')}`}
                </li>
                <li>✓ {t('plans.diagrams')}</li>
                <li>✓ {t('plans.photos')}</li>
              </ul>
            </li>
          )
        })}
      </ul>

      <section aria-labelledby="plan-buy" className="rounded-3xl border border-line bg-card p-5">
        <h2 id="plan-buy" className="font-semibold">
          {t('plans.howToBuyTitle')}
        </h2>
        <p className="mt-1 text-sm text-muted">{t('plans.howToBuy')}</p>
        {user && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm">{t('plans.yourId')}</span>
            <code className="rounded-lg bg-surface px-2 py-1 text-sm">{user.id}</code>
            <Button
              variant="secondary"
              className="min-h-10 px-3 text-sm"
              onClick={() => void copyText(user.id).then(setCopied)}
            >
              {copied ? t('plans.copied') : t('plans.copy')}
            </Button>
          </div>
        )}
        <a
          href={mailTo(t('contact.buySubject'), t('contact.buyBody', { id: user?.id ?? '' }))}
          className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-accent-fill px-5 font-semibold text-white hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {t('contact.write')}
        </a>
        <p className="mt-2 text-sm break-all text-muted select-all">{CONTACT_EMAIL}</p>
      </section>

      <section aria-labelledby="plan-own" className="rounded-3xl border border-line bg-surface p-5">
        <h2 id="plan-own" className="font-semibold">
          {t('plans.ownTitle')}
        </h2>
        <p className="mt-1 text-sm text-muted">{t('plans.ownAbout')}</p>
        <Link
          to="/connect-gemini"
          className="mt-2 inline-block font-semibold text-accent underline"
        >
          {t('plans.ownLink')}
        </Link>
      </section>
    </div>
  )
}
