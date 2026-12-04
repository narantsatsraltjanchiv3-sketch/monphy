import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { useAuth } from '../auth/useAuth'
import { useGemini } from '../gemini/useGemini'
import { monphyAiEnabled } from '../lib/monphyAi'
import { monphyEngine, ownKeyEngine, type AiEngine, type AiSource } from './engine'

const KEY = 'monphy.ai.source'
const listeners = new Set<() => void>()

function readSource(): AiSource {
  try {
    return localStorage.getItem(KEY) === 'own' ? 'own' : 'monphy'
  } catch {
    return 'monphy'
  }
}

/** Remember which AI the student chose on this device. */
export function setAiSource(source: AiSource) {
  try {
    localStorage.setItem(KEY, source)
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export type AiState = {
  /** loading: still reading the saved key · ready: engine works · none: nothing set up */
  status: 'loading' | 'ready' | 'none'
  engine: AiEngine | null
  /** What the student chose (MonPhy AI is the default). */
  choice: AiSource
  /** MonPhy AI exists in this build (server address set). */
  monphyAvailable: boolean
  choose: (source: AiSource) => void
}

/**
 * The AI to use right now:
 * - MonPhy AI by default, when the server is set up and the student is signed in;
 * - the student's own Gemini key when they chose it (or when MonPhy AI isn't available).
 */
export function useAi(): AiState {
  const { user } = useAuth()
  const gemini = useGemini()
  const choice = useSyncExternalStore(subscribe, readSource)
  const monphyAvailable = monphyAiEnabled() && !!user
  const ownClient = gemini.status === 'connected' ? gemini.client : null

  const useMonphy = monphyAvailable && choice === 'monphy'
  const engine = useMemo(
    () => (useMonphy ? monphyEngine() : ownClient ? ownKeyEngine(ownClient) : null),
    [useMonphy, ownClient],
  )
  const status: AiState['status'] = engine
    ? 'ready'
    : gemini.status === 'loading'
      ? 'loading'
      : 'none'
  const choose = useCallback((s: AiSource) => setAiSource(s), [])
  return { status, engine, choice, monphyAvailable, choose }
}
