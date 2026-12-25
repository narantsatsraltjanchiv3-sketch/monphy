import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import i18n from '../i18n'
import { apiRequest } from '../lib/api'
import { streamMonphyAi } from '../lib/monphyAi'
import {
  installFakeGoogle,
  makeIdToken,
  renderApp,
  signInStored,
  TEST_CLIENT_ID,
  testUser,
} from '../test/helpers'
import { silentIdToken } from './google'

vi.mock('./google', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./google')>()),
  getGoogleClientId: () => TEST_CLIENT_ID,
  silentIdToken: vi.fn(async () => null),
}))

const KEY = 'monphy.session'
type Call = { path: string; method: string; auth?: string }
let calls: Call[]
let cookie: boolean // what the browser + server would know
let online: boolean

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('mn')
  vi.stubEnv('VITE_API_BASE_URL', '/api')
  vi.mocked(silentIdToken).mockReset().mockResolvedValue(null)
  calls = []
  cookie = false
  online = true
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit = {}) => {
      const auth = (init.headers as Record<string, string> | undefined)?.Authorization
      const path = url.replace('/api', '')
      const method = init.method ?? 'GET'
      calls.push({ path, method, auth })
      if (!online) throw new TypeError('offline')
      if (path === '/session') {
        cookie = method === 'POST'
        return new Response('{"ok":true}')
      }
      if (!auth && !cookie) return new Response('{"error":"unauthorized"}', { status: 401 })
      if (path === '/ai') return new Response('data: {"t":"Сайн"}\n\n')
      return new Response('{"favorites":[],"lastOpened":null}')
    }),
  )
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

const sessions = () => calls.filter((c) => c.path === '/session').map((c) => c.method)
async function askAi() {
  let text = ''
  for await (const t of streamMonphyAi({ kind: 'diagram', lang: 'mn', topic: 'x' })) text += t
  return text
}

test('Google sign-in starts a session; the token itself is never saved', async () => {
  const google = installFakeGoogle()
  renderApp('/welcome')
  await waitFor(() => expect(google.id.renderButton).toHaveBeenCalled())
  const token = makeIdToken()
  act(() => google.respond(token))
  await waitFor(() => expect(localStorage.getItem(KEY)).toBe(testUser.id))
  expect(sessions()).toEqual(['POST'])
  expect(calls.find((c) => c.path === '/session')?.auth).toBe(`Bearer ${token}`)
  expect(JSON.stringify({ ...localStorage })).not.toContain(token.split('.')[1])
  // favorites load right after sign-in too
  await waitFor(() => expect(calls.some((c) => c.path === '/progress')).toBe(true))
})

test('after a reload the cookie is enough: AI and favorites work without asking Google', async () => {
  signInStored()
  localStorage.setItem(KEY, testUser.id)
  cookie = true
  renderApp('/home')
  await waitFor(() => expect(calls.some((c) => c.path === '/progress')).toBe(true))
  expect(await askAi()).toBe('Сайн')
  expect(calls.every((c) => c.auth === undefined)).toBe(true)
  expect(silentIdToken).not.toHaveBeenCalled()
})

test('an old cookie: one quiet try with Google, a new session, and the question is still answered', async () => {
  signInStored()
  localStorage.setItem(KEY, testUser.id)
  vi.mocked(silentIdToken).mockResolvedValue(makeIdToken())
  renderApp('/home')
  expect(await askAi()).toBe('Сайн')
  await waitFor(() => expect(localStorage.getItem(KEY)).toBe(testUser.id))
  expect(cookie).toBe(true)
})

test('an old cookie and Google can not help: "sign in again"', async () => {
  signInStored()
  localStorage.setItem(KEY, testUser.id)
  renderApp('/home')
  await expect(askAi()).rejects.toMatchObject({ kind: 'signin' })
  expect(localStorage.getItem(KEY)).toBeNull()
})

test("another student's cookie is never used", async () => {
  signInStored()
  localStorage.setItem(KEY, 'someone-else')
  cookie = true
  renderApp('/home')
  await expect(apiRequest('/usage')).rejects.toMatchObject({ status: 401 })
  expect(calls).toEqual([])
})

test('signing out ends the session; offline it is ended at the next start', async () => {
  signInStored()
  localStorage.setItem(KEY, testUser.id)
  cookie = true
  const app = renderApp('/settings')
  online = false
  fireEvent.click(screen.getByRole('button', { name: 'Гарах' }))
  await waitFor(() => expect(sessions()).toEqual(['DELETE']))
  await waitFor(() => expect(localStorage.getItem(KEY)).toBe('end'))
  expect(cookie).toBe(true)
  await expect(apiRequest('/usage')).rejects.toMatchObject({ status: 401 }) // signed out here at once

  app.unmount()
  online = true
  renderApp('/welcome')
  await waitFor(() => expect(cookie).toBe(false))
  await waitFor(() => expect(localStorage.getItem(KEY)).toBeNull())
})
