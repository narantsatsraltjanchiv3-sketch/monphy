import { fireEvent, screen, waitFor } from '@testing-library/react'
import i18n from '../i18n'
import { decodeJwtPayload } from '../lib/jwt'
import {
  installFakeGoogle,
  makeIdToken,
  renderApp,
  signInStored,
  TEST_CLIENT_ID,
  testUser,
} from '../test/helpers'
import { profileFromCredential } from './google'

beforeEach(async () => {
  localStorage.clear()
  delete window.google
  vi.unstubAllEnvs()
  await i18n.changeLanguage('mn')
})

describe('ID token helpers', () => {
  test('decodes UTF-8 (Mongolian) names', () => {
    expect(decodeJwtPayload<{ name: string }>(makeIdToken()).name).toBe('Бат-Эрдэнэ')
  })

  test('accepts a valid token and builds a minimal profile', () => {
    const { profile } = profileFromCredential(makeIdToken(), TEST_CLIENT_ID)
    expect(profile).toEqual(testUser)
  })

  test.each([
    ['wrong audience', { aud: 'someone-else' }],
    ['wrong issuer', { iss: 'https://evil.example' }],
    ['expired', { exp: 1000 }],
    ['unverified email', { email_verified: false }],
  ])('rejects %s', (_name, claims) => {
    expect(() => profileFromCredential(makeIdToken(claims), TEST_CLIENT_ID)).toThrow()
  })
})

describe('protected routes', () => {
  test.each(['/home', '/images', '/formulas', '/teacher', '/settings'])(
    '%s redirects to welcome when signed out',
    (path) => {
      renderApp(path)
      expect(screen.getByRole('heading', { name: 'MonPhy-д тавтай морил' })).toBeInTheDocument()
    },
  )

  test('signed-in student skips welcome and lands on home', () => {
    signInStored()
    renderApp('/welcome')
    expect(screen.getByRole('heading', { name: 'Сайн уу!' })).toBeInTheDocument()
  })
})

describe('Google sign-in flow', () => {
  test('shows a clear message when the client ID is missing', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', '')
    renderApp('/welcome')
    expect(await screen.findByRole('alert')).toHaveTextContent('VITE_GOOGLE_CLIENT_ID')
  })

  test('signs in, stores only the profile (no token), and returns to the requested page', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', TEST_CLIENT_ID)
    const google = installFakeGoogle()
    renderApp('/formulas')

    await waitFor(() => expect(google.id.renderButton).toHaveBeenCalled())
    expect(google.id.initialize).toHaveBeenCalledWith(
      expect.objectContaining({ client_id: TEST_CLIENT_ID }),
    )
    expect(google.id.renderButton.mock.calls[0][1]).toMatchObject({
      locale: 'mn',
      text: 'continue_with',
    })

    const token = makeIdToken()
    google.respond(token)

    expect(await screen.findByRole('heading', { name: 'Физикийн томьёо' })).toBeInTheDocument()
    const stored = localStorage.getItem('monphy.profile') ?? ''
    expect(JSON.parse(stored)).toEqual(testUser)
    // The Google token must never be written to localStorage
    for (let i = 0; i < localStorage.length; i++) {
      expect(localStorage.getItem(localStorage.key(i)!)).not.toContain(token.split('.')[1])
    }
  })

  test('shows an error for a bad token and stays on welcome', async () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', TEST_CLIENT_ID)
    const google = installFakeGoogle()
    renderApp('/welcome')
    await waitFor(() => expect(google.id.renderButton).toHaveBeenCalled())
    google.respond(makeIdToken({ aud: 'wrong' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Нэвтрэхэд алдаа гарлаа')
    expect(localStorage.getItem('monphy.profile')).toBeNull()
  })

  test('sign-out clears the profile and returns to welcome', async () => {
    signInStored()
    const google = installFakeGoogle()
    renderApp('/settings')
    expect(screen.getByText(testUser.email)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Гарах' }))
    expect(
      await screen.findByRole('heading', { name: 'MonPhy-д тавтай морил' }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('monphy.profile')).toBeNull()
    expect(google.id.disableAutoSelect).toHaveBeenCalled()
  })
})
