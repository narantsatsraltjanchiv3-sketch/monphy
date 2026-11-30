import { useCallback, useMemo, useState, type ReactNode } from 'react'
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

  const value = useMemo(
    () => ({ user, getIdToken, signIn, signOut }),
    [user, getIdToken, signIn, signOut],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
