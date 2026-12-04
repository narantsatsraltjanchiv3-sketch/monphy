import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { unitMn } from '../content/formulas/build'
import { cleanParams, type AnimParam } from './params'

const localUnit = (unit: string, lang: string) => {
  if (lang !== 'mn' || !unit) return unit
  try {
    return unitMn(unit)
  } catch {
    return unit
  }
}

/** 2.4 → "2,4" in Mongolian; degrees without a space. */
const showValue = (v: number, unit: string, lang: string) => {
  const n = lang === 'mn' ? String(v).replace('.', ',') : String(v)
  const u = localUnit(unit, lang)
  return !u ? n : u === '°' ? `${n}°` : `${n} ${u}`
}

type Props = { doc: string; title: string; onError?: (message: string) => void }

/**
 * Runs an animation document in a locked-down iframe:
 *   sandbox="allow-scripts" (NO allow-same-origin, popups, forms, top navigation)
 *   + the CSP inside the document blocks all network requests.
 * Controls talk to it only through postMessage; messages from anywhere else are ignored.
 */
export function AnimationFrame({ doc, title, onError }: Props) {
  const { t, i18n } = useTranslation()
  const frame = useRef<HTMLIFrameElement>(null)
  const [ready, setReady] = useState<{ controls: boolean; params: AnimParam[] } | null>(null)
  const [values, setValues] = useState<Record<string, number>>({})
  const [playing, setPlaying] = useState(true)
  const errorCb = useRef(onError)
  useEffect(() => {
    errorCb.current = onError
  })

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return
      const d = e.data as {
        source?: string
        type?: string
        controls?: boolean
        params?: unknown
        message?: unknown
      }
      if (!d || d.source !== 'monphy-anim') return
      if (d.type === 'ready') {
        const params = cleanParams(d.params)
        setReady({ controls: d.controls === true, params })
        setValues(Object.fromEntries(params.map((p) => [p.name, p.value])))
        setPlaying(true)
      } else if (d.type === 'error') {
        errorCb.current?.(String(d.message ?? 'error').slice(0, 200))
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  const send = (cmd: string, extra: Record<string, unknown> = {}) =>
    frame.current?.contentWindow?.postMessage({ source: 'monphy-host', cmd, ...extra }, '*')

  const btn =
    'min-h-11 flex-1 rounded-2xl border border-line bg-surface px-3 font-semibold hover:border-neutral-400 focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-40'

  return (
    <div className="flex flex-col gap-3">
      <iframe
        ref={frame}
        title={title}
        srcDoc={doc}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        allow=""
        className="aspect-[16/11] w-full rounded-2xl border border-line bg-white"
        data-testid="animation-frame"
      />
      <div className="flex gap-2">
        <button
          type="button"
          className={btn}
          disabled={!ready?.controls}
          onClick={() => {
            send(playing ? 'pause' : 'play')
            setPlaying(!playing)
          }}
        >
          {t(playing ? 'visuals.pause' : 'visuals.play')}
        </button>
        <button
          type="button"
          className={btn}
          disabled={!ready?.controls}
          onClick={() => {
            send('reset')
            send('play')
            setPlaying(true)
          }}
        >
          {t('visuals.reset')}
        </button>
      </div>
      {ready && !ready.controls && <p className="text-sm text-muted">{t('visuals.noControls')}</p>}
      {ready?.params.map((p) => {
        const id = `anim-${p.name}`
        const v = values[p.name] ?? p.value
        return (
          <div key={p.name} className="flex flex-col gap-1">
            <label htmlFor={id} className="flex justify-between text-sm font-medium">
              <span>{p.label}</span>
              <span className="text-muted tabular-nums">
                {showValue(v, p.unit, i18n.resolvedLanguage ?? 'mn')}
              </span>
            </label>
            <input
              id={id}
              type="range"
              min={p.min}
              max={p.max}
              step={p.step}
              value={v}
              onChange={(e) => {
                const value = Number(e.target.value)
                setValues((s) => ({ ...s, [p.name]: value }))
                send('set', { name: p.name, value })
                setPlaying(true)
              }}
              className="accent-[var(--color-accent)]"
            />
          </div>
        )
      })}
    </div>
  )
}
