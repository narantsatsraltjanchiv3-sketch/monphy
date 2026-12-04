import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { BackLink } from '../../components/BackLink'
import { Button } from '../../components/Button'
import { FavoriteButton } from '../../components/FavoriteButton'
import { TeacherIcon } from '../../components/icons'
import { MathText, Tex } from '../../components/Tex'
import { getFormula, getFormulaTopic } from '../../content/formulaRepo'
import { displayTex, formulaTex, symbolTex } from '../../content/formulaText'
import { copyText } from '../../lib/clipboard'
import { recordLastOpened } from '../../lib/progressSync'
import { teacherState } from '../../teacher/launch'
import { pickSample } from '../../visuals/samples'
import { VisualsPanel } from '../../visuals/VisualsPanel'
import { useAsync } from '../../lib/useAsync'
import { useLocalized } from '../../lib/useLocalized'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-2 leading-relaxed text-ink/90">{children}</div>
    </section>
  )
}

export function FormulaScreen() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const l = useLocalized()
  const { topicId = '', formulaId = '' } = useParams()
  const data = useAsync(`formula:${formulaId}`, async () => ({
    formula: await getFormula(formulaId),
    topic: await getFormulaTopic(topicId),
  }))
  const navigate = useNavigate()
  const [search, setSearch] = useSearchParams()
  const tab = search.get('tab') === 'visuals' ? 'visuals' : 'formula'
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  useEffect(() => {
    if (copied === 'idle') return
    const id = setTimeout(() => setCopied('idle'), 2000)
    return () => clearTimeout(id)
  }, [copied])

  const openedId = data.data?.formula?.id
  useEffect(() => {
    if (openedId) recordLastOpened('formula', openedId)
  }, [openedId])

  if (data.loading) return null
  const formula = data.data?.formula
  if (!formula || formula.topicId !== topicId)
    return <Navigate to={`/formulas/${topicId}`} replace />

  return (
    <div className="flex flex-col gap-4">
      <BackLink
        to={`/formulas/${topicId}`}
        label={data.data?.topic ? l(data.data.topic.name) : t('formulas.title')}
      />

      <div className="flex items-start justify-between gap-2">
        <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          {l(formula.name)}
        </h1>
        <FavoriteButton id={formula.id} size="lg" />
      </div>

      <div
        role="tablist"
        aria-label={l(formula.name)}
        className="inline-flex self-start rounded-full border border-line bg-surface p-1"
      >
        {(['formula', 'visuals'] as const).map((k) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setSearch(k === 'visuals' ? { tab: 'visuals' } : {}, { replace: true })}
            className={`min-h-10 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-accent ${tab === k ? 'bg-ink text-surface' : 'text-muted hover:text-ink'}`}
          >
            {t(k === 'visuals' ? 'formulas.tabVisuals' : 'formulas.tabFormula')}
          </button>
        ))}
      </div>

      {tab === 'visuals' ? (
        <VisualsPanel
          key={formula.id}
          topic={`${l(formula.name)}: ${formulaTex(formula, lang)}.${formula.usage ? ` ${l(formula.usage)}` : ''}`}
          suggestedSample={pickSample(`${formula.name.en} ${formula.usage?.en ?? ''}`)}
        />
      ) : (
        <>
          <div
            className="overflow-x-auto rounded-3xl border border-line bg-card px-4 py-8 text-center text-2xl sm:text-3xl"
            data-testid="formula-display"
          >
            <Tex latex={displayTex(formulaTex(formula, lang))} display />
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <Button
              variant="secondary"
              onClick={async () =>
                setCopied((await copyText(formulaTex(formula, lang))) ? 'ok' : 'fail')
              }
              aria-live="polite"
            >
              {copied === 'ok'
                ? `✓ ${t('formulas.copied')}`
                : copied === 'fail'
                  ? t('formulas.copyFailed')
                  : t('formulas.copy')}
            </Button>
            <Button
              variant="secondary"
              icon={<TeacherIcon />}
              aria-describedby="explain-soon"
              onClick={() =>
                navigate('/teacher', {
                  state: teacherState({ kind: 'formula', formulaId: formula.id }),
                })
              }
            >
              {t('formulas.explain')}
            </Button>
          </div>
          <p id="explain-soon" className="-mt-2 text-center text-sm text-muted sm:text-right">
            {t('formulas.explainSoon')}
          </p>

          <Section title={t('formulas.variables')}>
            <table className="w-full text-left">
              <thead className="sr-only">
                <tr>
                  <th>{t('formulas.symbol')}</th>
                  <th>{t('formulas.meaning')}</th>
                  <th>{t('formulas.unit')}</th>
                </tr>
              </thead>
              <tbody>
                {formula.variables.map((v) => (
                  <tr key={v.symbol} className="border-t border-line first:border-0">
                    <td className="py-2 pr-3 align-top text-lg whitespace-nowrap">
                      <Tex latex={symbolTex(v, lang)} />
                    </td>
                    <td className="py-2 pr-3 align-top">
                      <MathText text={l(v.meaning)} />
                    </td>
                    <td className="py-2 text-right align-top whitespace-nowrap text-muted">
                      {l(v.unit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          {formula.usage && (
            <Section title={t('formulas.usage')}>
              <MathText text={l(formula.usage)} />
            </Section>
          )}

          {formula.example && (
            <Section title={t('formulas.example')}>
              <MathText text={l(formula.example)} />
            </Section>
          )}

          {formula.grades?.length ? (
            <section className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted">{t('formulas.grades')}:</span>
              {formula.grades.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-line bg-card px-3 py-1 text-sm font-medium"
                >
                  {g === 13 ? t('formulas.college') : t('formulas.grade', { grade: g })}
                </span>
              ))}
            </section>
          ) : null}
        </>
      )}
    </div>
  )
}
