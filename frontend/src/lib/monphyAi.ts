/**
 * MonPhy AI: the AI Teacher and visuals answered by MonPhy's server with MonPhy's own Gemini key.
 * The student needs no key. The server counts questions per plan (see lib/usage.ts).
 *
 * The app only sends safe choices (grade, difficulty, language, topic) and the conversation;
 * the server builds the instructions for Gemini itself.
 */
import { apiBaseUrl, getIdToken } from './api'
import { GeminiError, type ChatMessage, type GeminiErrorKind } from './gemini'
import { isUsage, setUsage } from './usage'

/** VITE_AI_URL (the AWS function URL), or `${VITE_API_BASE_URL}/ai` for the local server. */
export function aiUrl(): string {
  const direct = (import.meta.env.VITE_AI_URL ?? '').trim().replace(/\/+$/, '')
  if (direct) return direct
  const api = apiBaseUrl()
  return api ? `${api}/ai` : ''
}
export const monphyAiEnabled = () => aiUrl() !== ''

export type MonphyAiRequest =
  | {
      kind: 'chat'
      grade: number
      difficulty: 'easy' | 'medium' | 'hard'
      style: 'answer' | 'steps' | 'full'
      contents: ChatMessage[]
    }
  | { kind: 'diagram' | 'animation'; lang: 'mn' | 'en'; topic: string }

const SERVER_ERRORS: Record<string, GeminiErrorKind> = {
  limit: 'limit',
  plan_required: 'plan-required',
  busy: 'busy',
  free_cap: 'free-cap',
  budget: 'budget',
  blocked: 'blocked',
  network: 'network',
  unauthorized: 'signin',
  forbidden: 'signin',
}

function errorFromServer(status: number, body: { error?: string; usage?: unknown }): GeminiError {
  if (isUsage(body.usage)) setUsage(body.usage)
  const kind: GeminiErrorKind =
    (body.error && SERVER_ERRORS[body.error]) ||
    (status === 401 || status === 403 ? 'signin' : status >= 500 ? 'server' : 'unknown')
  return new GeminiError(kind, `MonPhy AI ${status}${body.error ? ` ${body.error}` : ''}`, {
    status,
  })
}

/** Ask MonPhy AI. Yields the answer piece by piece. Throws GeminiError. */
export async function* streamMonphyAi(
  request: MonphyAiRequest,
  signal?: AbortSignal,
): AsyncGenerator<string> {
  const url = aiUrl()
  if (!url) throw new GeminiError('server', 'MonPhy AI is not configured')
  const token = await getIdToken()
  if (!token) throw new GeminiError('signin', 'Not signed in')

  let res: Response
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    })
  } catch (e) {
    if (signal?.aborted || (e instanceof DOMException && e.name === 'AbortError'))
      throw new GeminiError('aborted', 'Request cancelled')
    throw new GeminiError('network', 'Network error')
  }
  if (!res.ok || !res.body) {
    let body: { error?: string; usage?: unknown } = {}
    try {
      body = (await res.json()) as typeof body
    } catch {
      /* not JSON */
    }
    throw errorFromServer(res.status, body)
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  const handle = (event: string): string => {
    const data = event
      .split('\n')
      .filter((l) => l.startsWith('data:'))
      .map((l) => l.slice(5).trimStart())
      .join('\n')
    if (!data) return ''
    const msg = JSON.parse(data) as { t?: string; done?: boolean; usage?: unknown; error?: string }
    if (msg.error) throw errorFromServer(200, msg)
    if (msg.done && isUsage(msg.usage)) setUsage(msg.usage)
    return msg.t ?? ''
  }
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
    if (e instanceof GeminiError) throw e
    if (signal?.aborted) throw new GeminiError('aborted', 'Request cancelled')
    throw new GeminiError('network', 'Stream interrupted')
  } finally {
    reader.releaseLock()
  }
}
