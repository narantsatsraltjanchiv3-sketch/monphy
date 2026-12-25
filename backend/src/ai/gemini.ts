/**
 * MonPhy's server-side Gemini client (MonPhy's own paid key).
 * - The key: a Worker secret on Cloudflare (GEMINI_API_KEY), SSM Parameter Store on AWS (ai/ssmKey.ts),
 *   or backend/.env locally.
 * - It is sent only in the x-goog-api-key header to Google, never logged, never returned.
 * - Only token COUNTS are logged (for cost tracking), never questions or answers.
 */
import { env } from '../lib/env'

const BASE = 'https://generativelanguage.googleapis.com/v1beta'

export type Part = { text: string } | { inlineData: { mimeType: string; data: string } }
export type Content = { role: 'user' | 'model'; parts: Part[] }
export type GenerateRequest = {
  model: string
  contents: Content[]
  systemInstruction: string
  temperature: number
  maxOutputTokens: number
}
export type TokenUsage = { prompt: number; output: number; thoughts: number }
export const noTokens = (): TokenUsage => ({ prompt: 0, output: 0, thoughts: 0 })

export type AiErrorKind = 'blocked' | 'quota' | 'server' | 'model-unavailable' | 'config' | 'network'
export class AiError extends Error {
  readonly kind: AiErrorKind
  readonly status?: number
  constructor(kind: AiErrorKind, message: string, status?: number) {
    super(message)
    this.name = 'AiError'
    this.kind = kind
    this.status = status
  }
}

// ---------- the key ----------

let cachedKey: { value: string; at: number } | null = null
const KEY_CACHE_MS = 10 * 60_000 // re-read every 10 minutes so a rotated key is picked up

/** Where the key comes from when it is not in GEMINI_API_KEY (AWS: SSM, set by ai/ssmKey.ts). */
let keyLoader: ((name: string) => Promise<string | undefined>) | null = null
export const setKeyLoader = (load: typeof keyLoader) => {
  keyLoader = load
}

export async function getGeminiKey(): Promise<string> {
  if (env.geminiApiKey) return env.geminiApiKey // Cloudflare secret, or backend/.env locally
  if (!env.geminiKeyParam || !keyLoader) throw new AiError('config', 'Gemini key is not configured')
  if (cachedKey && Date.now() - cachedKey.at < KEY_CACHE_MS) return cachedKey.value
  const value = (await keyLoader(env.geminiKeyParam))?.trim()
  if (!value) throw new AiError('config', 'Gemini key parameter is empty')
  cachedKey = { value, at: Date.now() }
  return value
}

/** For tests. */
export const resetKeyCache = () => {
  cachedKey = null
}

// ---------- calling Gemini ----------

type Chunk = {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] }; finishReason?: string }[]
  promptFeedback?: { blockReason?: string }
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number }
}
const BLOCK = new Set(['SAFETY', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'RECITATION'])

function errorFor(status: number): AiError {
  if (status === 429) return new AiError('quota', `Gemini ${status}`, status)
  if (status === 404) return new AiError('model-unavailable', `Gemini ${status}`, status)
  if (status === 400 || status === 401 || status === 403) return new AiError('config', `Gemini ${status}`, status)
  return new AiError('server', `Gemini ${status}`, status)
}

/** `seen` is filled with the token counts as they arrive, so a stopped answer can be counted too. */
export type StreamFn = (req: GenerateRequest, signal?: AbortSignal, seen?: TokenUsage) => AsyncGenerator<string, TokenUsage>

/**
 * Stream an answer from Gemini. Yields text pieces; returns the token counts at the end.
 * Retries once on a temporary Google error before anything was sent to the student.
 */
export async function* streamGemini(req: GenerateRequest, signal?: AbortSignal, fetchImpl: typeof fetch = fetch, usage: TokenUsage = noTokens()): AsyncGenerator<string, TokenUsage> {
  const key = await getGeminiKey()
  const body = JSON.stringify({
    contents: req.contents,
    systemInstruction: { parts: [{ text: req.systemInstruction }] },
    generationConfig: { temperature: req.temperature, maxOutputTokens: req.maxOutputTokens },
  })
  const url = `${BASE}/models/${encodeURIComponent(req.model)}:streamGenerateContent?alt=sse`

  let res: Response | null = null
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      res = await fetchImpl(url, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key }, body, signal })
    } catch {
      throw new AiError('network', 'Could not reach Gemini')
    }
    if (res.ok) break
    if (res.status >= 500 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 800))
      continue
    }
    throw errorFor(res.status)
  }
  if (!res?.ok || !res.body) throw new AiError('server', 'Empty answer from Gemini')

  let gotText = false
  const handle = (event: string): string => {
    const data = event
      .split('\n')
      .filter((l) => l.startsWith('data:'))
      .map((l) => l.slice(5).trimStart())
      .join('\n')
    if (!data || data === '[DONE]') return ''
    let chunk: Chunk
    try {
      chunk = JSON.parse(data) as Chunk
    } catch {
      return ''
    }
    if (chunk.usageMetadata) {
      usage.prompt = chunk.usageMetadata.promptTokenCount ?? usage.prompt
      usage.output = chunk.usageMetadata.candidatesTokenCount ?? usage.output
      usage.thoughts = chunk.usageMetadata.thoughtsTokenCount ?? usage.thoughts
    }
    if (chunk.promptFeedback?.blockReason) throw new AiError('blocked', 'Blocked')
    const cand = chunk.candidates?.[0]
    const text = (cand?.content?.parts ?? [])
      .filter((p) => !p.thought)
      .map((p) => p.text ?? '')
      .join('')
    if (!gotText && !text && cand?.finishReason && BLOCK.has(cand.finishReason)) throw new AiError('blocked', 'Blocked')
    if (text) gotText = true
    return text
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  try {
    for (;;) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, '\n')
      let sep: number
      while ((sep = buffer.indexOf('\n\n')) !== -1) {
        const text = handle(buffer.slice(0, sep))
        buffer = buffer.slice(sep + 2)
        if (text) yield text
      }
      if (done) break
    }
    if (buffer.trim()) {
      const text = handle(buffer)
      if (text) yield text
    }
  } catch (e) {
    if (e instanceof AiError) throw e
    throw new AiError('network', 'Stream interrupted')
  } finally {
    reader.releaseLock()
  }
  return usage
}
