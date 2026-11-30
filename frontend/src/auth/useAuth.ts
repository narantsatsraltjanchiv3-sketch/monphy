import { createContext, useContext } from 'react'
import type { UserProfile } from './google'

export type AuthValue = {
  user: UserProfile | null
  /** Current ID token if the in-memory session is still valid (for API calls in Prompt 10). */
  getIdToken: () => string | null
  signIn: (profile: UserProfile, idToken: string, expiresAt: number) => void
  signOut: () => void
}

export const AuthContext = createContext<AuthValue | null>(null)

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
