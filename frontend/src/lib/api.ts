/**
 * Talks to the MonPhy backend (AWS API Gateway, or the local API in development).
 * - Enabled only when VITE_API_BASE_URL is set; otherwise the app uses its built-in data.
 * - Every request carries the student's Google ID token; the backend verifies it.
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

type TokenProvider = () => Promise<string | null>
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

/** A valid Google ID token for MonPhy's own services (null when signed out). */
export const getIdToken = () => tokenProvider()

export async function apiRequest<T>(
  path: string,
  init: {
    method?: 'GET' | 'PUT' | 'DELETE'
    body?: unknown
    timeoutMs?: number
    tokenTimeoutMs?: number
  } = {},
): Promise<T> {
  if (!apiEnabled()) throw new ApiError(0, 'API not configured')
  const token = init.tokenTimeoutMs
    ? await Promise.race([
        tokenProvider(),
        new Promise<null>((r) => setTimeout(() => r(null), init.tokenTimeoutMs)),
      ])
    : await tokenProvider()
  if (!token) throw new ApiError(401, 'Not signed in')
  let res: Response
  try {
    res = await fetch(`${apiBaseUrl()}${path}`, {
      method: init.method ?? 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      signal: AbortSignal.timeout(init.timeoutMs ?? 8000),
    })
  } catch {
    throw new ApiError(0, 'Network error')
  }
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
