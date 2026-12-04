import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocalized } from '../lib/useLocalized'
import { dailyItem } from '../tools/daily'
import { SparkIcon } from './icons'
import { MathText } from './Tex'

/** "Tip of the day" or "Problem of the day" on the Home screen; changes at local midnight. */
export function DailyCard() {
  const { t } = useTranslation()
  const l = useLocalized()
  const [offset, setOffset] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const item = dailyItem(offset)
  const isTip = item.kind === 'tip'

  return (
    <section
      aria-labelledby="daily-title"
      className="rounded-3xl border border-line bg-surface p-5"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <SparkIcon width={22} height={22} />
        </span>
        <h2 id="daily-title" className="flex-1 font-semibold">
          {offset === 0
            ? t(isTip ? 'daily.tipToday' : 'daily.problemToday')
            : t(isTip ? 'daily.tip' : 'daily.problem')}
        </h2>
        {item.grade && (
          <span className="rounded-full bg-card px-2.5 py-1 text-xs font-medium text-muted">
            {t('daily.grade', { grade: item.grade })}
          </span>
        )}
      </div>

      {item.kind === 'tip' ? (
        <>
          <p className="mt-3 font-semibold">
            <MathText text={l(item.title)} />
          </p>
          <p className="mt-1 leading-relaxed">
            <MathText text={l(item.text)} />
          </p>
        </>
      ) : (
        <>
          <p className="mt-3 leading-relaxed">
            <MathText text={l(item.question)} />
          </p>
          {showAnswer && (
            <div className="mt-3 rounded-2xl bg-card p-4">
              <p className="font-semibold">
                {t('daily.answer')}: <MathText text={l(item.answer)} />
              </p>
              <p className="mt-1 text-muted">
                <MathText text={l(item.solution)} />
              </p>
            </div>
          )}
        </>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {item.kind === 'problem' && (
          <button
            type="button"
            aria-expanded={showAnswer}
            onClick={() => setShowAnswer((v) => !v)}
            className="min-h-10 rounded-full bg-ink px-4 text-sm font-semibold text-surface hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t(showAnswer ? 'daily.hideAnswer' : 'daily.showAnswer')}
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setOffset((o) => o + 1)
            setShowAnswer(false)
          }}
          className="min-h-10 rounded-full border border-line px-4 text-sm font-semibold hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent"
        >
          {t('daily.next')}
        </button>
      </div>
    </section>
  )
}
