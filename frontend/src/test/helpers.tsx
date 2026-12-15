import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { AuthProvider } from '../auth/AuthContext'
import { GeminiProvider } from '../gemini/GeminiProvider'
import type { UserProfile } from '../auth/google'

export const TEST_CLIENT_ID = 'test-client.apps.googleusercontent.com'

export const testUser: UserProfile = {
  id: '1234567890',
  name: 'Бат-Эрдэнэ',
  email: 'student@example.com',
  picture: 'https://lh3.googleusercontent.com/a/test',
}

export function base64url(text: string) {
  const bytes = new TextEncoder().encode(text)
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export function makeIdToken(claims: Record<string, unknown> = {}) {
  const payload = {
    iss: 'https://accounts.google.com',
    aud: TEST_CLIENT_ID,
    sub: testUser.id,
    email: testUser.email,
    email_verified: true,
    name: testUser.name,
    picture: testUser.picture,
    exp: Math.floor(Date.now() / 1000) + 3600,
    ...claims,
  }
  return `${base64url('{"alg":"RS256","typ":"JWT"}')}.${base64url(JSON.stringify(payload))}.signature`
}

export function signInStored(user: UserProfile = testUser) {
  localStorage.setItem('monphy.profile', JSON.stringify(user))
}

export function renderApp(path: string | { pathname: string; state?: unknown }) {
  return render(
    <AuthProvider>
      <GeminiProvider>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </GeminiProvider>
    </AuthProvider>,
  )
}

/** Fake Google Identity Services. Returns a function that simulates Google calling back. */
export function installFakeGoogle() {
  let callback: ((r: GoogleCredentialResponse) => void) | undefined
  const id = {
    initialize: vi.fn((cfg: GoogleIdConfig) => {
      callback = cfg.callback
    }),
    renderButton: vi.fn((el: HTMLElement, _options: GoogleButtonConfig) => {
      el.innerHTML = '<div role="button">Google</div>'
    }),
    disableAutoSelect: vi.fn(),
    revoke: vi.fn(),
    cancel: vi.fn(),
    prompt: vi.fn(),
  }
  window.google = { accounts: { id } }
  return { id, respond: (credential: string) => callback?.({ credential }) }
}
