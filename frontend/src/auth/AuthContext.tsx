import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SESSION, setSessionRejected, setTokenProvider } from '../lib/api'
import { endSession, finishSignOut, forgetSession, hasSession, startSession } from '../lib/session'
import { getGoogleClientId, profileFromCredential, silentIdToken } from './google'
import type { UserProfile } from './google'
import { AuthContext } from './useAuth'

const PROFILE_KEY = 'monphy.profile'

/** In-memory session: the Google ID token never touches localStorage. */
type Session = { idToken: string; expiresAt: number }

function readStoredProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY)
    if (!raw) return null
    const p = JSON.parse(raw) as Partial<UserProfile>
    return p &&
      typeof p.id === 'string' &&
      typeof p.email === 'string' &&
      typeof p.name === 'string'
      ? {
          id: p.id,
          email: p.email,
          name: p.name,
          picture: typeof p.picture === 'string' ? p.picture : undefined,
        }
      : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(readStoredProfile)
  const [session, setSession] = useState<Session | null>(null)
  // The same, readable at once: requests start before React has updated the state
  const sessionRef = useRef(session)
  const userRef = useRef(user)

  const signIn = useCallback((profile: UserProfile, idToken: string, expiresAt: number) => {
    userRef.current = profile
    sessionRef.current = { idToken, expiresAt }
    setUser(profile)
    setSession({ idToken, expiresAt })
    startSession(idToken, profile.id) // stay signed in after Google's hour is over
    try {
      // Minimal profile only — no tokens
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    } catch {
      /* storage blocked: stay signed in for this tab only */
    }
  }, [])

  const signOut = useCallback(() => {
    userRef.current = null
    sessionRef.current = null
    setUser(null)
    setSession(null)
    endSession()
    try {
      localStorage.removeItem(PROFILE_KEY)
    } catch {
      /* ignore */
    }
    window.google?.accounts.id.disableAutoSelect()
  }, [])

  const getIdToken = useCallback(
    () => (session && session.expiresAt > Date.now() + 30_000 ? session.idToken : null),
    [session],
  )

  // Give the API client a way to prove who is signed in: Google's token while it is fresh, then
  // MonPhy's own session cookie, and only if that is gone a new token from Google.
  useEffect(() => {
    finishSignOut()
    setSessionRejected(forgetSession)
    let refreshing: Promise<string | null> | null = null
    let lastAttempt = 0
    setTokenProvider(async () => {
      const u = userRef.current
      if (!u) return null
      const s = sessionRef.current
      if (s && s.expiresAt > Date.now() + 60_000) {
        startSession(s.idToken, u.id) // only if it failed before
        return s.idToken
      }
      if (hasSession(u.id)) return SESSION
      const clientId = getGoogleClientId()
      if (!clientId) return null
      if (!refreshing && Date.now() - lastAttempt < 5 * 60_000) return null // don't keep prompting
      refreshing ??= (async () => {
        lastAttempt = Date.now()
        const credential = await silentIdToken(clientId)
        if (!credential) return null
        try {
          const { profile, expiresAt } = profileFromCredential(credential, clientId)
          if (profile.id !== userRef.current?.id) return null // different Google account: ignore
          signIn(profile, credential, expiresAt)
          return credential
        } catch {
          return null
        }
      })().finally(() => {
        refreshing = null
      })
      return refreshing
    })
    return () => setTokenProvider(async () => null)
  }, [signIn])

  const value = useMemo(
    () => ({ user, getIdToken, signIn, signOut }),
    [user, getIdToken, signIn, signOut],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
