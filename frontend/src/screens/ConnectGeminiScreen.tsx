import type { TFunction } from 'i18next'
import { useEffect, useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../components/Button'
import { ParentNote } from '../components/ParentNote'
import { setAiSource } from '../ai/useAi'
import { useGemini } from '../gemini/useGemini'
import { GeminiError, type GeminiModel } from '../lib/gemini'
import { KeyStoreError } from '../lib/keyStore'

export const AI_STUDIO_URL = 'https://aistudio.google.com/apikey'

type Phase = 'idle' | 'testing'

function errorMessage(e: unknown, t: TFunction): string {
  if (e instanceof KeyStoreError) return t('gemini.errors.storage')
  if (e instanceof GeminiError) {
    const base = t(`gemini.errors.${e.kind}`)
    if (e.kind === 'quota' && e.retryAfterSec)
      return `${base} ${t('gemini.errors.retryIn', { seconds: e.retryAfterSec })}`
    if ((e.kind === 'server' || e.kind === 'unknown') && e.status)
      return `${base} ${t('gemini.errors.code', { code: e.status })}`
    return base
  }
  return t('gemini.errors.unknown')
}

function InfoBox({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-3xl border border-line bg-card p-5">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 text-muted">{body}</p>
    </section>
  )
}

export function ConnectGeminiScreen() {
  const { t } = useTranslation()
  const { status, model, client, connect, disconnect, setModel } = useGemini()
  const [key, setKey] = useState('')
  const [show, setShow] = useState(false)
  const [phase, setPhase] = useState<Phase>('idle')
  const [error, setError] = useState<string | null>(null)
  const [models, setModels] = useState<GeminiModel[]>([])
  const [replacing, setReplacing] = useState(false)
  const [warning, setWarning] = useState<string | null>(null)

  // Load the model list for the picker once connected
  useEffect(() => {
    if (!client) return
    const ctrl = new AbortController()
    client
      .listModels(ctrl.signal)
      .then(setModels)
      .catch(() => {
        /* picker falls back to the current model */
      })
    return () => ctrl.abort()
  }, [client])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!key.trim()) {
      setError(t('gemini.errors.empty'))
      return
    }
    setPhase('testing')
    setError(null)
    setWarning(null)
    try {
      const result = await connect(key)
      setAiSource('own') // they set up their own key: use it
      setModels(result.models)
      setWarning(result.warning ? errorMessage(result.warning, t) : null)
      setKey('')
      setShow(false)
      setReplacing(false)
    } catch (err) {
      setError(errorMessage(err, t))
    } finally {
      setPhase('idle')
    }
  }

  const connected = status === 'connected' && !replacing
  const modelOptions = models.some((m) => m.id === model)
    ? models
    : [{ id: model, label: model }, ...models]

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('gemini.title')}</h1>
        <p className="mt-2 text-muted">{t('gemini.intro')}</p>
      </div>

      {status === 'loading' && (
        <div role="status" className="flex items-center gap-3 text-muted">
          <span
            className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-accent"
            aria-hidden
          />
          {t('app.loading')}
        </div>
      )}

      {connected && (
        <section
          className="rounded-3xl border border-green-600/30 bg-green-50 dark:bg-green-950/40 p-5"
          aria-live="polite"
        >
          <p className="flex items-center gap-2 text-lg font-semibold text-green-800 dark:text-green-300">
            <span aria-hidden>✓</span> {t('gemini.connected')}
          </p>
          <p className="mt-1 text-green-900/80 dark:text-green-200/80">
            {t('gemini.connectedHint')}
          </p>
          {warning && (
            <p
              role="status"
              className="mt-3 rounded-2xl border border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-900 dark:text-amber-200"
            >
              {t('gemini.savedButBusy')} {warning}
            </p>
          )}

          <label htmlFor="gemini-model" className="mt-5 block font-semibold">
            {t('gemini.model')}
          </label>
          <select
            id="gemini-model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-2 min-h-12 w-full rounded-2xl border border-line bg-surface px-4 focus-visible:outline-2 focus-visible:outline-accent"
          >
            {modelOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-muted">{t('gemini.modelHint')}</p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" onClick={() => setReplacing(true)}>
              {t('gemini.replace')}
            </Button>
            <Button
              variant="ghost"
              className="text-accent"
              onClick={() => {
                setWarning(null)
                setAiSource('monphy')
                void disconnect()
              }}
            >
              {t('gemini.disconnect')}
            </Button>
          </div>
        </section>
      )}

      {status !== 'loading' && !connected && (
        <>
          <ParentNote context="gemini" />
          <ol className="flex flex-col gap-3">
            {(['1', '2', '3'] as const).map((n) => (
              <li key={n} className="rounded-3xl border border-line bg-card p-5">
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-fill font-bold text-white">
                    {n}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-semibold">{t(`gemini.steps.${n}.title`)}</h2>
                    <p className="mt-1 text-muted">{t(`gemini.steps.${n}.body`)}</p>
                  </div>
                </div>
                {/* Screenshot placeholder: replace with /src/assets/gemini-step-{n}.webp */}
                <div className="mt-4 flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-line bg-surface text-sm text-muted">
                  {t('gemini.screenshotSoon')}
                </div>
                {n === '1' && (
                  <a
                    href={AI_STUDIO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-ink px-5 font-semibold text-surface hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t('gemini.openStudio')} <span aria-hidden>↗</span>
                  </a>
                )}
              </li>
            ))}
          </ol>

          <form onSubmit={onSubmit} className="rounded-3xl border border-line p-5" noValidate>
            <label htmlFor="gemini-key" className="block font-semibold">
              {t('gemini.keyLabel')}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="gemini-key"
                name="gemini-api-key"
                type={show ? 'text' : 'password'}
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="AIza…"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                data-1p-ignore
                data-lpignore="true"
                aria-invalid={!!error}
                aria-describedby={error ? 'gemini-error' : undefined}
                className="min-h-12 min-w-0 flex-1 rounded-2xl border border-line bg-surface px-4 font-mono focus-visible:outline-2 focus-visible:outline-accent"
              />
              <Button
                variant="secondary"
                onClick={() => setShow((s) => !s)}
                aria-pressed={show}
                aria-controls="gemini-key"
              >
                {t(show ? 'gemini.hide' : 'gemini.show')}
              </Button>
            </div>

            {error && (
              <p
                id="gemini-error"
                role="alert"
                className="mt-3 rounded-2xl bg-accent/5 p-3 text-ink"
              >
                {error}
              </p>
            )}

            <Button type="submit" fullWidth className="mt-4" disabled={phase === 'testing'}>
              {phase === 'testing' ? (
                <>
                  <span
                    className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    aria-hidden
                  />
                  {t('gemini.testing')}
                </>
              ) : (
                t('gemini.testSave')
              )}
            </Button>
            {replacing && (
              <Button
                variant="ghost"
                fullWidth
                className="mt-2"
                onClick={() => setReplacing(false)}
              >
                {t('gemini.cancel')}
              </Button>
            )}
          </form>
        </>
      )}

      <InfoBox title={t('gemini.limits.title')} body={t('gemini.limits.body')} />
      <InfoBox title={t('gemini.privacy.title')} body={t('gemini.privacy.body')} />
    </div>
  )
}
