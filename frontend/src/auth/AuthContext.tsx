import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { setTokenProvider } from '../lib/api'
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

  const signIn = useCallback((profile: UserProfile, idToken: string, expiresAt: number) => {
    setUser(profile)
    setSession({ idToken, expiresAt })
    try {
      // Minimal profile only — no tokens
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    } catch {
      /* storage blocked: stay signed in for this tab only */
    }
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
    setSession(null)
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

  // Give the API client a way to get a valid token, refreshing silently after a page reload.
  const sessionRef = useRef(session)
  const userRef = useRef(user)
  useEffect(() => {
    sessionRef.current = session
    userRef.current = user
  })
  useEffect(() => {
    let refreshing: Promise<string | null> | null = null
    let lastAttempt = 0
    // Fresh token kept right here too: React state updates later, and requests can't wait for it
    let fresh: Session | null = null
    setTokenProvider(async () => {
      for (const s of [sessionRef.current, fresh]) {
        if (s && s.expiresAt > Date.now() + 60_000) return s.idToken
      }
      const u = userRef.current
      const clientId = getGoogleClientId()
      if (!u || !clientId) return null
      if (!refreshing && Date.now() - lastAttempt < 5 * 60_000) return null // don't keep prompting
      refreshing ??= (async () => {
        lastAttempt = Date.now()
        const credential = await silentIdToken(clientId)
        if (!credential) return null
        try {
          const { profile, expiresAt } = profileFromCredential(credential, clientId)
          if (profile.id !== userRef.current?.id) return null // different Google account: ignore
          fresh = { idToken: credential, expiresAt }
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
