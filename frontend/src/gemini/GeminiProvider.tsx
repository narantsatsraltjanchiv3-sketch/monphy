import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from '../auth/useAuth'
import { createGeminiClient, DEFAULT_MODEL, GeminiError, modelCandidates } from '../lib/gemini'
import { deleteApiKey, hasStoredApiKey, loadApiKey, saveApiKey } from '../lib/keyStore'
import { deleteAllChats } from '../teacher/chatStore'
import { GeminiContext, type GeminiStatus } from './useGemini'

const MODEL_KEY = 'monphy.gemini.model'

function readModel(): string {
  try {
    return localStorage.getItem(MODEL_KEY) || DEFAULT_MODEL
  } catch {
    return DEFAULT_MODEL
  }
}

export function GeminiProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  // The decrypted key lives only in memory
  const [apiKey, setApiKey] = useState<string | null>(null)
  const [loadedFor, setLoadedFor] = useState<string | null>(null)
  const [model, setModelState] = useState(readModel)

  // Load this student's key when they sign in; wipe it when they sign out.
  useEffect(() => {
    let cancelled = false
    const run = async () => {
      if (!userId) {
        if (hasStoredApiKey()) await deleteApiKey()
        await deleteAllChats() // shared devices: next student must not see this chat
        if (!cancelled) {
          setApiKey(null)
          setLoadedFor(null)
        }
        return
      }
      const key = await loadApiKey(userId).catch(() => null)
      if (!cancelled) {
        setApiKey(key)
        setLoadedFor(userId)
      }
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [userId])

  const status: GeminiStatus = !userId
    ? 'disconnected'
    : loadedFor !== userId
      ? 'loading'
      : apiKey
        ? 'connected'
        : 'disconnected'

  const client = useMemo(
    () => (apiKey ? createGeminiClient({ apiKey, model }) : null),
    [apiKey, model],
  )

  const setModel = useCallback((m: string) => {
    setModelState(m)
    try {
      localStorage.setItem(MODEL_KEY, m)
    } catch {
      /* ignore */
    }
  }, [])

  const connect = useCallback(
    async (rawKey: string) => {
      if (!userId) throw new Error('Not signed in')
      const key = rawKey.trim()
      // 1) Listing models proves the key itself is valid (wrong key → throws here)
      const models = await createGeminiClient({ apiKey: key }).listModels()

      // 2) A tiny test answer. If a model is busy or not available, try the next one.
      //    No automatic retries here so the student isn't kept waiting.
      const quick = createGeminiClient({ apiKey: key, maxRetries: 0 })
      const candidates = modelCandidates(models, model)
      let chosen = candidates[0] ?? model
      let warning: GeminiError | null = null
      for (const m of candidates) {
        try {
          await quick.ping(m)
          chosen = m
          warning = null
          break
        } catch (e) {
          if (!(e instanceof GeminiError)) throw e
          if (e.kind === 'invalid-key') throw e
          warning ??= e
          if (e.kind === 'quota') break // whole key is limited right now; trying others won't help
          // 'server' (busy) or 'model-unavailable': try the next model
        }
      }

      // 3) The key is valid, so save it even if Gemini is busy right now
      await saveApiKey(key, userId)
      setModel(chosen)
      setApiKey(key)
      setLoadedFor(userId)
      return { models, warning }
    },
    [userId, model, setModel],
  )

  const disconnect = useCallback(async () => {
    await deleteApiKey()
    setApiKey(null)
  }, [])

  const value = useMemo(
    () => ({ status, model, client, connect, disconnect, setModel }),
    [status, model, client, connect, disconnect, setModel],
  )
  return <GeminiContext.Provider value={value}>{children}</GeminiContext.Provider>
}
