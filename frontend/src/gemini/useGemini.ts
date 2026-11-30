import { createContext, useContext } from 'react'
import type { GeminiClient, GeminiError, GeminiModel } from '../lib/gemini'

export type ConnectResult = { models: GeminiModel[]; warning: GeminiError | null }

export type GeminiStatus = 'loading' | 'connected' | 'disconnected'

export type GeminiValue = {
  status: GeminiStatus
  model: string
  /** Ready-to-use client (null until connected). All AI features use this. */
  client: GeminiClient | null
  /**
   * Check the key with Google, then save it encrypted on this device.
   * Throws GeminiError / KeyStoreError if the key is wrong or can't be saved.
   * If the key is valid but Gemini is busy or out of quota right now, it is still saved
   * and `warning` explains why the test answer failed.
   */
  connect: (apiKey: string) => Promise<ConnectResult>
  disconnect: () => Promise<void>
  setModel: (model: string) => void
}

export const GeminiContext = createContext<GeminiValue | null>(null)

export function useGemini(): GeminiValue {
  const ctx = useContext(GeminiContext)
  if (!ctx) throw new Error('useGemini must be used inside <GeminiProvider>')
  return ctx
}
