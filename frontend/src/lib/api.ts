/**
 * Talks to the MonPhy backend (AWS API Gateway, or the local API in development).
 * - Enabled only when VITE_API_BASE_URL is set; otherwise the app uses its built-in data.
 * - Every request carries the student's Google ID token, or MonPhy's session cookie (lib/session.ts).
 * - NEVER sends the Gemini key (it isn't available here, and the backend refuses it).
 */
export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message = `API ${status}`) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const apiBaseUrl = () => (import.meta.env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '')
export const apiEnabled = () => apiBaseUrl() !== ''

/** Instead of a token: the browser sends MonPhy's session cookie by itself. */
export const SESSION = 'session-cookie'
type TokenProvider = () => Promise<string | null>
let onSessionRejected: (sentAt: number) => void = () => {}
/** Set by AuthProvider: the server no longer accepts the cookie. */
export const setSessionRejected = (fn: (sentAt: number) => void) => {
  onSessionRejected = fn
}

let tokenProvider: TokenProvider = async () => null

/** Set by AuthProvider: returns a valid Google ID token, refreshing it silently if needed. */
export function setTokenProvider(fn: TokenProvider) {
  tokenProvider = fn
  tokenListeners.forEach((l) => l())
}

const tokenListeners = new Set<() => void>()
/** Called when sign-in becomes ready (or changes), e.g. to load data that needed a token. */
export function onTokenProviderChange(fn: () => void) {
  tokenListeners.add(fn)
  return () => tokenListeners.delete(fn)
}

/**
 * fetch() as the signed-in student: `send` gets the sign-in headers. null = not signed in.
 * If the session cookie was refused (too old), tries once more with a new Google token.
 */
export async function fetchSignedIn(
  send: (auth: Record<string, string>) => Promise<Response>,
  getToken: TokenProvider = () => tokenProvider(),
): Promise<Response | null> {
  const headers = (t: string): Record<string, string> =>
    t === SESSION ? {} : { Authorization: `Bearer ${t}` }
  const token = await getToken()
  if (!token) return null
  const sentAt = Date.now()
  const res = await send(headers(token))
  if (token !== SESSION || res.status !== 401) return res
  onSessionRejected(sentAt)
  const next = await getToken()
  return next ? send(headers(next)) : res
}

export async function apiRequest<T>(
  path: string,
  init: {
    method?: 'GET' | 'PUT' | 'POST' | 'DELETE'
    body?: unknown
    timeoutMs?: number
    tokenTimeoutMs?: number
  } = {},
): Promise<T> {
  if (!apiEnabled()) throw new ApiError(0, 'API not configured')
  const { tokenTimeoutMs } = init
  let res: Response | null
  try {
    res = await fetchSignedIn(
      (auth) =>
        fetch(`${apiBaseUrl()}${path}`, {
          method: init.method ?? 'GET',
          headers: {
            ...auth,
            ...(init.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
          },
          body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
          signal: AbortSignal.timeout(init.timeoutMs ?? 8000),
        }),
      tokenTimeoutMs
        ? () =>
            Promise.race([
              tokenProvider(),
              new Promise<null>((r) => setTimeout(() => r(null), tokenTimeoutMs)),
            ])
        : undefined,
    )
  } catch {
    throw new ApiError(0, 'Network error')
  }
  if (!res) throw new ApiError(401, 'Not signed in')
  if (!res.ok) throw new ApiError(res.status)
  return (await res.json()) as T
}

/**
 * Load data from the API once, falling back to built-in data on any problem.
 * After a failure we use the fallback for a minute instead of retrying on every screen.
 */
export function apiWithFallback<T>(path: string, fallback: T, isValid: (x: unknown) => x is T) {
  let cache: Promise<T> | null = null
  let failedAt = 0
  const load = (): Promise<T> => {
    if (!apiEnabled() || Date.now() - failedAt < 60_000) return Promise.resolve(fallback)
    // Content is also built in, so don't make the student wait for a slow token refresh
    cache ??= apiRequest<unknown>(path, { tokenTimeoutMs: 1500 })
      .then((data) => {
        if (!isValid(data)) throw new ApiError(500, 'Unexpected response')
        return data
      })
      .catch(() => {
        failedAt = Date.now()
        cache = null
        return fallback
      })
    return cache
  }
  load.reset = () => {
    cache = null
    failedAt = 0
  }
  return load
}
