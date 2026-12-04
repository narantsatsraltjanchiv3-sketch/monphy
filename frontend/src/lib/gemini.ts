/**
 * MonPhy Gemini client: the ONE place that talks to the Gemini API.
 *
 * - Calls go straight from the student's browser to Google. Never via our backend.
 * - The key is sent in the `x-goog-api-key` header, never in a URL, never logged.
 * - Supports text chat, image input and streaming (SSE).
 */

export const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta'
/** Google's alias that always points to the current Flash model. */
export const DEFAULT_MODEL = 'gemini-flash-latest'

export type GeminiErrorKind =
  | 'invalid-key'
  | 'quota'
  | 'model-unavailable'
  | 'blocked'
  | 'network'
  | 'server'
  | 'aborted'
  | 'unknown'
  // MonPhy AI (our server) only:
  | 'limit' // today's questions / this month's animations are used up
  | 'plan-required' // this plan has no animations
  | 'busy' // MonPhy AI is very busy right now (try again in a minute)
  | 'free-cap' // all free questions for today are used up (come back tomorrow)
  | 'budget' // this month's Pro/Max limit is used up
  | 'signin' // sign in again

export class GeminiError extends Error {
  readonly kind: GeminiErrorKind
  readonly status?: number
  /** Seconds Google asks us to wait (rate limits). */
  readonly retryAfterSec?: number

  constructor(
    kind: GeminiErrorKind,
    message: string,
    opts: { status?: number; retryAfterSec?: number } = {},
  ) {
    super(message)
    this.name = 'GeminiError'
    this.kind = kind
    this.status = opts.status
    this.retryAfterSec = opts.retryAfterSec
  }
}

export type TextPart = { text: string }
export type ImagePart = { inlineData: { mimeType: string; data: string } }
export type Part = TextPart | ImagePart
export type ChatMessage = { role: 'user' | 'model'; parts: Part[] }

export type GenerateOptions = {
  model?: string
  systemInstruction?: string
  temperature?: number
  maxOutputTokens?: number
  signal?: AbortSignal
}

export type GenerateResult = {
  text: string
  finishReason?: string
}

export type GeminiModel = { id: string; label: string }

type ClientOptions = {
  apiKey: string
  model?: string
  fetchImpl?: typeof fetch
  /** Automatic retries for temporary server errors (500/503/504). */
  maxRetries?: number
  sleep?: (ms: number) => Promise<void>
}

// ---------- helpers ----------

export const textPart = (text: string): TextPart => ({ text })

/** Turn a photo (File/Blob) into an image part for Gemini. */
export async function imagePart(file: Blob): Promise<ImagePart> {
  const buf = new Uint8Array(await file.arrayBuffer())
  let binary = ''
  for (let i = 0; i < buf.length; i += 0x8000)
    binary += String.fromCharCode(...buf.subarray(i, i + 0x8000))
  return { inlineData: { mimeType: file.type || 'image/jpeg', data: btoa(binary) } }
}

type ApiErrorBody = {
  error?: {
    code?: number
    message?: string
    status?: string
    details?: { '@type'?: string; reason?: string; retryDelay?: string }[]
  }
}

async function toGeminiError(res: Response): Promise<GeminiError> {
  let body: ApiErrorBody = {}
  try {
    body = (await res.json()) as ApiErrorBody
  } catch {
    /* not JSON */
  }
  const err = body.error ?? {}
  const details = err.details ?? []
  const reason = details.find((d) => d.reason)?.reason
  const retryDelay = details.find((d) => d.retryDelay)?.retryDelay
  const retryAfterSec = retryDelay
    ? Math.ceil(parseFloat(retryDelay))
    : Number(res.headers.get('retry-after')) || undefined
  // Never include anything that could contain the key in messages
  const message = `Gemini ${res.status}${err.status ? ` ${err.status}` : ''}`
  if (import.meta.env.DEV) {
    // Dev only: Google's reason, with anything key-like removed
    console.warn(
      '[Gemini]',
      res.status,
      err.status ?? '',
      (err.message ?? '').replace(/AIza[\w-]+/g, '[key]'),
    )
  }
  const opts = { status: res.status, retryAfterSec }

  if (reason === 'API_KEY_INVALID' || /api key not valid/i.test(err.message ?? ''))
    return new GeminiError('invalid-key', message, opts)
  if (res.status === 401) return new GeminiError('invalid-key', message, opts)
  if (res.status === 403)
    return new GeminiError(
      reason === 'SERVICE_DISABLED' || /api key/i.test(err.message ?? '')
        ? 'invalid-key'
        : 'model-unavailable',
      message,
      opts,
    )
  if (res.status === 404) return new GeminiError('model-unavailable', message, opts)
  if (res.status === 429) return new GeminiError('quota', message, opts)
  if (res.status >= 500) return new GeminiError('server', message, opts)
  return new GeminiError('unknown', message, opts)
}

type Candidate = {
  content?: {
    parts?: {
      text?: string
      thought?: boolean
      inlineData?: { mimeType?: string; data?: string }
    }[]
  }
  finishReason?: string
}
type GenerateResponse = {
  candidates?: Candidate[]
  promptFeedback?: { blockReason?: string }
}

const BLOCK_REASONS = new Set(['SAFETY', 'BLOCKLIST', 'PROHIBITED_CONTENT', 'SPII', 'RECITATION'])

function extractText(chunk: GenerateResponse): string {
  const parts = chunk.candidates?.[0]?.content?.parts ?? []
  return parts
    .filter((p) => !p.thought)
    .map((p) => p.text ?? '')
    .join('')
}

function assertNotBlocked(chunk: GenerateResponse, hasText: boolean) {
  if (chunk.promptFeedback?.blockReason)
    throw new GeminiError('blocked', `Blocked: ${chunk.promptFeedback.blockReason}`)
  const finish = chunk.candidates?.[0]?.finishReason
  if (!hasText && finish && BLOCK_REASONS.has(finish))
    throw new GeminiError('blocked', `Blocked: ${finish}`)
}

const isAbort = (e: unknown) => e instanceof DOMException && e.name === 'AbortError'

// ---------- client ----------

export function createGeminiClient({
  apiKey,
  model: defaultModel = DEFAULT_MODEL,
  fetchImpl = (...args) => fetch(...args),
  maxRetries = 2,
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
}: ClientOptions) {
  if (!apiKey) throw new GeminiError('invalid-key', 'Missing API key')

  const headers = { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }

  async function request(url: string, init: RequestInit): Promise<Response> {
    for (let attempt = 0; ; attempt++) {
      let res: Response
      try {
        res = await fetchImpl(url, { ...init, headers })
      } catch (e) {
        if (isAbort(e) || init.signal?.aborted)
          throw new GeminiError('aborted', 'Request cancelled')
        throw new GeminiError('network', 'Network error')
      }
      if (res.ok) return res
      const err = await toGeminiError(res)
      if (err.kind === 'server' && attempt < maxRetries) {
        await sleep(800 * 2 ** attempt) // 0.8 s, 1.6 s
        continue
      }
      throw err
    }
  }

  function buildBody(messages: ChatMessage[], opts: GenerateOptions) {
    const generationConfig: Record<string, number> = {}
    if (opts.temperature !== undefined) generationConfig.temperature = opts.temperature
    if (opts.maxOutputTokens !== undefined) generationConfig.maxOutputTokens = opts.maxOutputTokens
    return JSON.stringify({
      contents: messages,
      ...(opts.systemInstruction
        ? { systemInstruction: { parts: [{ text: opts.systemInstruction }] } }
        : {}),
      ...(Object.keys(generationConfig).length ? { generationConfig } : {}),
    })
  }

  const modelPath = (m?: string) =>
    `${GEMINI_BASE_URL}/models/${encodeURIComponent(m || defaultModel)}`

  return {
    model: defaultModel,

    /** Models this key can use for chat. */
    async listModels(signal?: AbortSignal): Promise<GeminiModel[]> {
      const res = await request(`${GEMINI_BASE_URL}/models?pageSize=200`, { method: 'GET', signal })
      const data = (await res.json()) as {
        models?: { name: string; displayName?: string; supportedGenerationMethods?: string[] }[]
      }
      return (data.models ?? [])
        .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
        .map((m) => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name }))
        .filter(
          (m) =>
            /gemini/i.test(m.id) &&
            !/embedding|tts|image|audio|live|robotics|computer-use/i.test(m.id),
        )
    },

    /** One complete answer. */
    async generate(messages: ChatMessage[], opts: GenerateOptions = {}): Promise<GenerateResult> {
      const res = await request(`${modelPath(opts.model)}:generateContent`, {
        method: 'POST',
        body: buildBody(messages, opts),
        signal: opts.signal,
      })
      const data = (await res.json()) as GenerateResponse
      const text = extractText(data)
      assertNotBlocked(data, text.length > 0)
      return { text, finishReason: data.candidates?.[0]?.finishReason }
    },

    /** Stream the answer piece by piece as it arrives. */
    async *stream(messages: ChatMessage[], opts: GenerateOptions = {}): AsyncGenerator<string> {
      const res = await request(`${modelPath(opts.model)}:streamGenerateContent?alt=sse`, {
        method: 'POST',
        body: buildBody(messages, opts),
        signal: opts.signal,
      })
      if (!res.body) throw new GeminiError('unknown', 'Empty stream')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let gotText = false

      const handleEvent = (event: string) => {
        const data = event
          .split('\n')
          .filter((l) => l.startsWith('data:'))
          .map((l) => l.slice(5).trimStart())
          .join('\n')
        if (!data || data === '[DONE]') return ''
        const chunk = JSON.parse(data) as GenerateResponse
        const text = extractText(chunk)
        assertNotBlocked(chunk, gotText || text.length > 0)
        if (text) gotText = true
        return text
      }

      try {
        for (;;) {
          const { value, done } = await reader.read()
          buffer += decoder.decode(value, { stream: !done }).replace(/\r\n/g, '\n')
          let sep: number
          while ((sep = buffer.indexOf('\n\n')) !== -1) {
            const text = handleEvent(buffer.slice(0, sep))
            buffer = buffer.slice(sep + 2)
            if (text) yield text
          }
          if (done) break
        }
        if (buffer.trim()) {
          const text = handleEvent(buffer)
          if (text) yield text
        }
      } catch (e) {
        if (e instanceof GeminiError) throw e
        if (isAbort(e) || opts.signal?.aborted)
          throw new GeminiError('aborted', 'Request cancelled')
        throw new GeminiError('network', 'Stream interrupted')
      } finally {
        reader.releaseLock()
      }
    },

    /** Image-generation models this key can use (may be none on free accounts). */
    async listImageModels(signal?: AbortSignal): Promise<GeminiModel[]> {
      const res = await request(`${GEMINI_BASE_URL}/models?pageSize=200`, { method: 'GET', signal })
      const data = (await res.json()) as {
        models?: { name: string; displayName?: string; supportedGenerationMethods?: string[] }[]
      }
      return (data.models ?? [])
        .filter(
          (m) =>
            m.supportedGenerationMethods?.includes('generateContent') &&
            /gemini.*image/i.test(m.name),
        )
        .map((m) => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name }))
    },

    /** Native image generation (Gemini image models). Returns the first image in the answer. */
    async generateImage(
      prompt: string,
      model: string,
      signal?: AbortSignal,
    ): Promise<{ mimeType: string; data: string }> {
      const res = await request(`${modelPath(model)}:generateContent`, {
        method: 'POST',
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
        }),
        signal,
      })
      const data = (await res.json()) as GenerateResponse & {
        candidates?: {
          content?: { parts?: { inlineData?: { mimeType?: string; data?: string } }[] }
        }[]
      }
      assertNotBlocked(data, false)
      const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)
      if (!part?.inlineData?.data) throw new GeminiError('unknown', 'No image in answer')
      return { mimeType: part.inlineData.mimeType || 'image/png', data: part.inlineData.data }
    },

    /** Tiny request to prove the key and model work. */
    async ping(model?: string, signal?: AbortSignal): Promise<void> {
      await this.generate([{ role: 'user', parts: [{ text: 'Reply with: OK' }] }], {
        model,
        signal,
      })
    },
  }
}

export type GeminiClient = ReturnType<typeof createGeminiClient>

/** Models to try when connecting, best first: preferred, stable Flash, Flash-Lite, then others. */
export function modelCandidates(models: GeminiModel[], preferred?: string, max = 4): string[] {
  const ids = models.map((m) => m.id)
  const flash = ids.filter((id) => /flash/.test(id) && !/lite|preview|exp/.test(id))
  const lite = ids.filter((id) => /flash-lite/.test(id) && !/preview|exp/.test(id))
  const ordered = [
    preferred && ids.includes(preferred) ? preferred : '',
    pickDefaultModel(models),
    ...flash,
    ...lite,
    ...ids,
  ]
  return [...new Set(ordered.filter(Boolean))].slice(0, max)
}

/** Pick a sensible default from the models this key can use. */
export function pickDefaultModel(models: GeminiModel[]): string {
  const ids = models.map((m) => m.id)
  if (ids.includes(DEFAULT_MODEL)) return DEFAULT_MODEL
  return (
    ids.find((id) => /flash/.test(id) && !/lite|preview|exp/.test(id)) ?? ids[0] ?? DEFAULT_MODEL
  )
}
