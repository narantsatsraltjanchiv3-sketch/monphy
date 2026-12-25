import { fireEvent, screen, waitFor } from '@testing-library/react'
import i18n from '../i18n'
import { hasStoredApiKey, saveApiKey } from '../lib/keyStore'
import { loadChat, saveChat } from '../teacher/chatStore'
import {
  installFakeGoogle,
  makeIdToken,
  renderApp,
  signInStored,
  TEST_CLIENT_ID,
  testUser,
} from '../test/helpers'

vi.mock('../auth/google', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../auth/google')>()),
  getGoogleClientId: () => TEST_CLIENT_ID,
  silentIdToken: vi.fn(async () => makeIdToken()),
}))

const API = 'https://api.monphy.test'
let fetchMock: ReturnType<typeof vi.fn>
let deleteStatus = 200

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('mn')
  vi.stubEnv('VITE_GOOGLE_CLIENT_ID', TEST_CLIENT_ID)
  vi.stubEnv('VITE_API_BASE_URL', API)
  deleteStatus = 200
  fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    if (url === `${API}/account` && init?.method === 'DELETE')
      return new Response(JSON.stringify({ deleted: true }), { status: deleteStatus })
    return new Response('{}', { status: 404 })
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

const deleteCalls = () =>
  fetchMock.mock.calls.filter(([u, i]) => u === `${API}/account` && i?.method === 'DELETE')

test('delete my account: asks first, deletes on the server and on this device, then signs out', async () => {
  signInStored()
  const google = installFakeGoogle()
  localStorage.setItem('monphy.favorites.formulas', '["ohm"]')
  localStorage.setItem('monphy.teacher.settings', '{"grade":9}')
  localStorage.setItem('monphy.lang', 'mn')
  await saveApiKey('AIza' + 'x'.repeat(35), testUser.id)
  await saveChat(testUser.id, [{ id: '1', role: 'user', text: 'Хүч гэж юу вэ?' }] as never)

  renderApp('/settings')
  fireEvent.click(screen.getByRole('button', { name: 'Бүртгэлээ устгах' }))
  expect(screen.getByRole('alertdialog')).toHaveTextContent('бүртгэлээ устгах уу')
  expect(deleteCalls()).toHaveLength(0) // nothing happens before "Yes"

  fireEvent.click(screen.getByRole('button', { name: 'Тийм, устгах' }))
  expect(await screen.findByText('Таны MonPhy бүртгэл устгагдлаа.')).toBeInTheDocument()

  const [, init] = deleteCalls()[0]
  expect((init!.headers as Record<string, string>).Authorization).toMatch(/^Bearer /)
  expect(localStorage.getItem('monphy.profile')).toBeNull()
  expect(localStorage.getItem('monphy.favorites.formulas')).toBeNull()
  expect(localStorage.getItem('monphy.teacher.settings')).toBeNull()
  expect(localStorage.getItem('monphy.lang')).toBe('mn') // device setting stays
  expect(hasStoredApiKey()).toBe(false)
  await waitFor(async () => expect(await loadChat(testUser.id)).toEqual([]))
  expect(google.id.revoke).toHaveBeenCalledWith(testUser.email)
})

test('if the server fails, nothing on the device is removed and the student stays signed in', async () => {
  signInStored()
  installFakeGoogle()
  deleteStatus = 500
  localStorage.setItem('monphy.favorites.formulas', '["ohm"]')
  renderApp('/settings')
  fireEvent.click(screen.getByRole('button', { name: 'Бүртгэлээ устгах' }))
  fireEvent.click(screen.getByRole('button', { name: 'Тийм, устгах' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Юу ч устаагүй')
  expect(localStorage.getItem('monphy.profile')).not.toBeNull()
  expect(localStorage.getItem('monphy.favorites.formulas')).toBe('["ohm"]')
})

test('cancel closes the question without deleting', () => {
  signInStored()
  renderApp('/settings')
  fireEvent.click(screen.getByRole('button', { name: 'Бүртгэлээ устгах' }))
  fireEvent.click(screen.getByRole('button', { name: 'Болих' }))
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  expect(deleteCalls()).toHaveLength(0)
})

test('privacy page is public and linked from the welcome screen', async () => {
  renderApp('/welcome')
  fireEvent.click(screen.getByRole('link', { name: 'Нууцлалын бодлого' }))
  expect(await screen.findByRole('heading', { name: 'Нууцлалын бодлого' })).toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'MonPhy-ийн серверт хадгалагдана' }),
  ).toBeInTheDocument()
  expect(screen.getByText(/MonPhy асуулт, зураг, хариултыг хадгалдаггүй/)).toBeInTheDocument()
  await i18n.changeLanguage('en')
  expect(await screen.findByRole('heading', { name: 'Privacy policy' })).toBeInTheDocument()
})
