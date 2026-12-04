import type { TFunction } from 'i18next'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { useAi } from '../ai/useAi'
import { GeminiError } from '../lib/gemini'
import { animationsLeft, useUsage } from '../lib/usage'
import { AnimationFrame } from './AnimationFrame'
import { VisualError } from './errors'
import { generateAnimation, generateDiagram, generateIllustration } from './generate'
import { pickSample, sampleDoc, SAMPLES, type SampleId } from './samples'
import { saveBlob } from './saveBlob'
import { SvgView } from './SvgView'

type Mode = 'diagram' | 'animation' | 'illustration' | 'examples'
const MODES: Mode[] = ['diagram', 'animation', 'illustration', 'examples']
/** Errors about the student's MonPhy AI plan: show them (with a link to plans), not a sample. */
const PLAN_ERRORS = new Set(['limit', 'plan-required', 'busy', 'free-cap', 'budget', 'signin'])

type Result =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string; plans?: boolean }
  | { status: 'diagram'; svg: string }
  | { status: 'animation'; doc: string; fallback?: SampleId }
  | { status: 'illustration'; mimeType: string; data: string }

function message(e: unknown, mode: Mode, t: TFunction): string {
  if (e instanceof VisualError) return t(`visuals.errors.${e.kind}`)
  if (e instanceof GeminiError) {
    if (
      mode === 'illustration' &&
      (e.kind === 'model-unavailable' || e.kind === 'quota' || e.kind === 'unknown')
    )
      return t('visuals.illustrationUnavailable')
    return t(`gemini.errors.${e.kind}`)
  }
  return t('gemini.errors.unknown')
}

type Props = {
  /** What to visualize (editable by the student). */
  topic: string
  /** Ready-made sample to suggest first, if any. */
  suggestedSample?: SampleId | null
  /** Open on this tab (e.g. 'animation' from the button under an answer). */
  initialMode?: 'diagram' | 'animation'
}

/** Diagrams, animations, illustrations and ready-made examples for a physics topic. */
export function VisualsPanel({ topic: initialTopic, suggestedSample, initialMode }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'en' ? 'en' : 'mn'
  const ai = useAi()
  const engine = ai.engine
  const connected = ai.status === 'ready' && !!engine
  const monphy = engine?.source === 'monphy'
  const usage = useUsage(monphy)
  // Free MonPhy AI plan: no animations, so don't offer to make one
  const animationLocked = monphy && usage?.animations.limit === 0
  // Image generation only with the student's own key
  const modes = engine?.client ? MODES : MODES.filter((m) => m !== 'illustration')

  const [topic, setTopic] = useState(initialTopic)
  // null = not chosen yet: decide once we know whether Gemini is connected
  const [chosenMode, setMode] = useState<Mode | null>(initialMode ?? null)
  const mode: Mode =
    chosenMode && modes.includes(chosenMode) ? chosenMode : connected ? 'diagram' : 'examples'
  const [results, setResults] = useState<Partial<Record<Mode, Result>>>({})
  const [sample, setSample] = useState<SampleId>(
    suggestedSample ?? pickSample(initialTopic) ?? 'projectile',
  )
  const [animError, setAnimError] = useState<string | null>(null)
  const abort = useRef<AbortController | null>(null)

  useEffect(() => () => abort.current?.abort(), [])

  const result = results[mode] ?? { status: 'idle' }
  const setResult = (m: Mode, r: Result) => setResults((all) => ({ ...all, [m]: r }))
  const exampleDoc = useMemo(() => sampleDoc(sample, lang), [sample, lang])

  const run = async (m: Mode) => {
    if (!engine || !topic.trim()) return
    abort.current?.abort()
    const ctrl = new AbortController()
    abort.current = ctrl
    setAnimError(null)
    setResult(m, { status: 'loading' })
    try {
      if (m === 'diagram')
        setResult(m, {
          status: 'diagram',
          svg: await generateDiagram(engine, topic, lang, ctrl.signal),
        })
      else if (m === 'animation')
        setResult(m, {
          status: 'animation',
          doc: await generateAnimation(engine, topic, lang, ctrl.signal),
        })
      else if (m === 'illustration' && engine.client)
        setResult(m, {
          status: 'illustration',
          ...(await generateIllustration(engine.client, topic, lang, ctrl.signal)),
        })
    } catch (e) {
      if (e instanceof GeminiError && e.kind === 'aborted') return
      if (e instanceof GeminiError && PLAN_ERRORS.has(e.kind)) {
        setResult(m, {
          status: 'error',
          message: t(`gemini.errors.${e.kind}${m === 'animation' ? 'Animation' : ''}`, {
            defaultValue: t(`gemini.errors.${e.kind}`),
          }),
          plans: e.kind !== 'signin',
        })
        return
      }
      if (m === 'animation') {
        // Fall back to a hand-made example so the student still sees something
        const fb = pickSample(topic) ?? suggestedSample ?? 'projectile'
        setResult(m, { status: 'animation', doc: sampleDoc(fb, lang), fallback: fb })
      } else setResult(m, { status: 'error', message: message(e, m, t) })
    }
  }

  const tab = (active: boolean) =>
    `min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-accent ${
      active
        ? 'bg-ink text-surface'
        : 'border border-line bg-surface text-ink hover:border-neutral-400'
    }`
  const generateLabel = {
    diagram: 'visuals.generateDiagram',
    animation: 'visuals.generateAnimation',
    illustration: 'visuals.generateIllustration',
  } as const
  const fileName =
    topic
      .trim()
      .slice(0, 40)
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '') || 'monphy'

  if (ai.status === 'loading') {
    return (
      <section
        aria-label={t('visuals.title')}
        aria-busy="true"
        className="flex items-center gap-3 text-muted"
      >
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent"
          aria-hidden
        />
        {t('app.loading')}
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4" aria-label={t('visuals.title')}>
      <div
        role="tablist"
        aria-label={t('visuals.title')}
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        {modes.map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            className={tab(mode === m)}
            onClick={() => setMode(m)}
          >
            {t(`visuals.modes.${m}`)}
          </button>
        ))}
      </div>

      {mode !== 'examples' && (
        <>
          {mode === 'animation' && animationLocked ? null : !connected ? (
            <p className="rounded-2xl bg-card p-4 text-muted">
              {t('visuals.needKey')}{' '}
              <Link to="/connect-gemini" className="font-semibold text-accent underline">
                {t('gemini.connect')}
              </Link>
            </p>
          ) : (
            <>
              <label className="flex flex-col gap-1">
                <span className="text-sm font-medium">{t('visuals.topicLabel')}</span>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  rows={2}
                  className="resize-none rounded-2xl border border-line bg-surface px-4 py-3 [field-sizing:content] focus-visible:outline-2 focus-visible:outline-accent"
                />
              </label>
              <Button
                onClick={() => void run(mode)}
                disabled={result.status === 'loading' || !topic.trim()}
              >
                {result.status === 'loading' ? (
                  <>
                    <span
                      className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                      aria-hidden
                    />
                    {t('visuals.generating')}
                  </>
                ) : result.status === 'idle' ? (
                  t(generateLabel[mode])
                ) : (
                  t('visuals.tryAgain')
                )}
              </Button>
            </>
          )}

          {connected && monphy && mode === 'animation' && usage && (
            <p className="text-sm text-muted">
              {usage.animations.limit > 0
                ? t('usage.animationsLeft', {
                    left: animationsLeft(usage),
                    limit: usage.animations.limit,
                  })
                : t('usage.animationsPro')}{' '}
              <Link to="/plans" className="font-semibold text-accent underline">
                {t('plans.link')}
              </Link>
            </p>
          )}
          {result.status === 'error' && (
            <p role="alert" className="rounded-2xl bg-accent/5 p-4">
              {result.message}
              {result.plans && (
                <>
                  {' '}
                  <Link to="/plans" className="font-semibold text-accent underline">
                    {t('plans.link')}
                  </Link>
                </>
              )}
            </p>
          )}
          {result.status === 'diagram' && (
            <SvgView
              svg={result.svg}
              alt={t('visuals.diagramAlt', { topic })}
              fileName={fileName}
            />
          )}
          {result.status === 'animation' && (
            <>
              {result.fallback && (
                <p
                  role="status"
                  className="rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-900 dark:text-amber-200"
                >
                  {t('visuals.fallbackNote')}
                </p>
              )}
              <AnimationFrame
                key={result.doc}
                doc={result.doc}
                title={t('visuals.frameTitle')}
                onError={setAnimError}
              />
            </>
          )}
          {result.status === 'illustration' && (
            <div className="flex flex-col gap-3">
              <img
                src={`data:${result.mimeType};base64,${result.data}`}
                alt={t('visuals.diagramAlt', { topic })}
                className="w-full rounded-2xl border border-line"
              />
              <Button
                variant="secondary"
                onClick={() =>
                  void fetch(`data:${result.mimeType};base64,${result.data}`)
                    .then((r) => r.blob())
                    .then((b) => saveBlob(b, `${fileName}.png`))
                }
              >
                {t('visuals.downloadPng')}
              </Button>
            </div>
          )}
        </>
      )}

      {mode === 'examples' && (
        <>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t('visuals.modes.examples')}
          >
            {SAMPLES.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={sample === s.id}
                className={tab(sample === s.id)}
                onClick={() => setSample(s.id)}
              >
                {s.name[lang]}
              </button>
            ))}
          </div>
          <AnimationFrame
            key={exampleDoc}
            doc={exampleDoc}
            title={t('visuals.frameTitle')}
            onError={setAnimError}
          />
        </>
      )}

      {animError && (
        <p role="alert" className="rounded-2xl bg-accent/5 p-3 text-sm">
          {t('visuals.errors.runtime')}
        </p>
      )}
      <p className="text-sm text-muted">{t('visuals.warning')}</p>
    </section>
  )
}
