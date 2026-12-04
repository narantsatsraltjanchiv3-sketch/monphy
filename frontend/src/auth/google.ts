import { decodeJwtPayload } from '../lib/jwt'

const GIS_SRC = 'https://accounts.google.com/gsi/client'
let gisPromise: Promise<void> | null = null

export function getGoogleClientId(): string {
  return (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim()
}

/** Load the Google Identity Services script once. */
export function loadGoogleIdentity(timeoutMs = 15000): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve()
  if (gisPromise) return gisPromise
  gisPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = GIS_SRC
    script.async = true
    script.defer = true
    const timer = setTimeout(() => fail(new Error('timeout')), timeoutMs)
    const fail = (err: Error) => {
      clearTimeout(timer)
      script.remove()
      gisPromise = null // allow retry
      reject(err)
    }
    script.onload = () => {
      clearTimeout(timer)
      if (window.google?.accounts?.id) resolve()
      else fail(new Error('gis-missing'))
    }
    script.onerror = () => fail(new Error('network'))
    document.head.appendChild(script)
  })
  return gisPromise
}

export type GoogleIdClaims = {
  iss: string
  aud: string
  sub: string
  exp: number
  email?: string
  email_verified?: boolean
  name?: string
  given_name?: string
  picture?: string
}

export type UserProfile = {
  id: string // Google "sub"
  name: string
  email: string
  picture?: string
}

/**
 * Light client-side sanity checks on a Google ID token.
 * Real signature verification happens on the backend (Prompt 10).
 */
export function profileFromCredential(
  credential: string,
  clientId: string,
  nowSec = Date.now() / 1000,
) {
  const c = decodeJwtPayload<GoogleIdClaims>(credential)
  if (c.aud !== clientId) throw new Error('aud')
  if (c.iss !== 'accounts.google.com' && c.iss !== 'https://accounts.google.com')
    throw new Error('iss')
  if (!c.exp || c.exp < nowSec) throw new Error('expired')
  if (!c.email || c.email_verified === false) throw new Error('email')
  const profile: UserProfile = {
    id: c.sub,
    name: c.name || c.given_name || c.email,
    email: c.email,
    picture: c.picture,
  }
  return { profile, expiresAt: c.exp * 1000 }
}

/**
 * Get a fresh ID token for an already signed-in student without the sign-in screen
 * (Google auto-select / One Tap). Resolves null if Google can't do it silently in time.
 */
export async function silentIdToken(clientId: string, timeoutMs = 6000): Promise<string | null> {
  try {
    await loadGoogleIdentity()
  } catch {
    return null
  }
  const id = window.google?.accounts.id
  if (!id) return null
  return new Promise((resolve) => {
    let done = false
    const finish = (v: string | null) => {
      if (done) return
      done = true
      clearTimeout(timer)
      resolve(v)
    }
    const timer = setTimeout(() => finish(null), timeoutMs)
    id.initialize({
      client_id: clientId,
      auto_select: true,
      use_fedcm_for_prompt: true,
      cancel_on_tap_outside: true,
      callback: ({ credential }) => finish(credential),
    })
    try {
      id.prompt()
    } catch {
      finish(null)
    }
  })
}
