import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { resetFormulaCache, getFormula, getFormulas } from '../content/formulaRepo'
import { getImages, resetImageCache } from '../content/imageRepo'
import i18n from '../i18n'
import { makeIdToken, renderApp, signInStored, TEST_CLIENT_ID } from '../test/helpers'
import { setTokenProvider } from './api'
import { getFavorites, resetFavoritesCache } from './favorites'

// In the full app the token comes from the sign-in system, which asks Google silently after a reload.
vi.mock('../auth/google', async (original) => ({
  ...(await original<typeof import('../auth/google')>()),
  silentIdToken: vi.fn(async () => makeIdToken()),
}))

const API = 'https://api.example.test'
const TOKEN = 'eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.c2lnbmF0dXJlLXNpZ25hdHVyZQ'
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

const apiImages = {
  topics: [{ id: 'motion', grade: 7, name: { mn: 'Хөдөлгөөн', en: 'Motion' } }],
  images: [
    {
      id: '7-motion-01',
      grade: 7,
      topicId: 'motion',
      title: { mn: 'Хурд (S3)', en: 'Speed (S3)' },
      description: { mn: 'S3-аас', en: 'From S3' },
      src: 'https://cdn.example.net/images/7-motion-01.webp',
      width: 1600,
      height: 1200,
      tags: [],
    },
  ],
}
const apiFormulas = {
  topics: [{ id: 'mechanics', name: { mn: 'Механик', en: 'Mechanics' }, icon: 'F' }],
  formulas: [
    {
      id: 'mechanics-speed',
      topicId: 'mechanics',
      name: { mn: 'Хурд (DynamoDB)', en: 'Speed' },
      latex: 'v = s/t',
      variables: [],
      usage: { mn: 'a', en: 'a' },
      example: { mn: 'b', en: 'b' },
      grades: [7],
    },
  ],
}

let fetchMock: ReturnType<typeof vi.fn>
let progressStore: { favorites: string[]; lastOpened: unknown }

beforeEach(async () => {
  vi.stubEnv('VITE_API_BASE_URL', API)
  vi.stubEnv('VITE_GOOGLE_CLIENT_ID', TEST_CLIENT_ID)
  localStorage.clear()
  resetFavoritesCache()
  resetImageCache()
  resetFormulaCache()
  await i18n.changeLanguage('mn')
  setTokenProvider(async () => TOKEN)
  progressStore = { favorites: ['optics-thin-lens'], lastOpened: null }
  fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
    const u = new URL(url)
    if (u.pathname === '/images') return json(apiImages)
    if (u.pathname === '/formulas') return json(apiFormulas)
    if (u.pathname === '/progress' && (init?.method ?? 'GET') === 'GET') return json(progressStore)
    if (u.pathname === '/progress' && init?.method === 'PUT') {
      progressStore = { ...progressStore, ...JSON.parse(init.body as string) }
      return json(progressStore)
    }
    return json({ error: 'not_found' }, 404)
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  setTokenProvider(async () => null)
})

const headersOf = (i: number) =>
  (fetchMock.mock.calls[i][1] as RequestInit).headers as Record<string, string>

test('images and formulas come from the API with the Google token, and are cached', async () => {
  const imgs = await getImages(7)
  expect(imgs[0].src).toBe('https://cdn.example.net/images/7-motion-01.webp')
  expect((await getFormula('mechanics-speed'))?.name.mn).toBe('Хурд (DynamoDB)')
  await getImages(7)
  await getFormulas()
  expect(fetchMock).toHaveBeenCalledTimes(2) // one call each, then cached
  expect(fetchMock.mock.calls[0][0]).toBe(`${API}/images`)
  expect(headersOf(0).Authorization).toBe(`Bearer ${TOKEN}`)
})

test('API down or broken → built-in data, and no retry storm', async () => {
  fetchMock.mockImplementation(async () => json({ error: 'server_error' }, 500))
  expect((await getImages(7)).length).toBeGreaterThan(1) // built-in data
  expect((await getFormula('dynamics-01'))?.latex).toBe('\\vec{F} = m \\vec{a}')
  await getImages(8)
  await getImages(9)
  expect(fetchMock.mock.calls.filter((c) => String(c[0]).endsWith('/images'))).toHaveLength(1)
})

test('no token (signed out or refresh failed) → built-in data without calling the API', async () => {
  setTokenProvider(async () => null)
  expect((await getImages(7)).length).toBeGreaterThan(1)
  expect(fetchMock).not.toHaveBeenCalled()
})

test('favorites are merged with the account and changes are saved to the API', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  signInStored()
  localStorage.setItem('monphy.favorites.formulas', JSON.stringify(['mechanics-speed']))
  resetFavoritesCache()
  renderApp('/formulas')

  // merged: account (optics-thin-lens) + device (mechanics-speed)
  await waitFor(() =>
    expect(new Set(getFavorites())).toEqual(new Set(['optics-thin-lens', 'mechanics-speed'])),
  )
  await act(async () => vi.advanceTimersByTime(100))
  await waitFor(() =>
    expect(new Set(progressStore.favorites)).toEqual(
      new Set(['optics-thin-lens', 'mechanics-speed']),
    ),
  )

  // starring a formula is saved (debounced)
  fireEvent.click(await screen.findByRole('link', { name: /Механик/ }))
  fireEvent.click(await screen.findByRole('link', { name: /Хурд \(DynamoDB\)/ }))
  await screen.findByRole('heading', { name: 'Хурд (DynamoDB)' })
  fireEvent.click(screen.getByRole('button', { name: 'Дуртайгаас хасах' }))
  await act(async () => vi.advanceTimersByTime(2000))
  await waitFor(() => expect(progressStore.favorites).toEqual(['optics-thin-lens']))
  // "last opened" is saved too (React's after-render step can run late under fake timers, so tick again)
  await act(async () => vi.advanceTimersByTime(2000))
  await waitFor(() =>
    expect(progressStore.lastOpened).toEqual({ kind: 'formula', id: 'mechanics-speed' }),
  )
  vi.useRealTimers()
})

test('nothing that looks like a Gemini key is ever sent to the backend', async () => {
  localStorage.setItem(
    'monphy.gemini.key',
    JSON.stringify({ v: 1, owner: 'x', iv: 'AIzaSyFAKE', ct: 'AIzaSyFAKE' }),
  )
  signInStored()
  renderApp('/formulas')
  await screen.findByRole('heading', { name: 'Физикийн томьёо' })
  await waitFor(() => expect(fetchMock).toHaveBeenCalled())
  for (const [url, init] of fetchMock.mock.calls as [string, RequestInit | undefined][]) {
    const everything = `${url} ${JSON.stringify(init?.headers ?? {})} ${init?.body ?? ''}`
    expect(everything).not.toMatch(/AIza/)
    expect(url.startsWith(API)).toBe(true)
  }
})

test('a slow token refresh does not block content: built-in data after 1.5 s', async () => {
  setTokenProvider(() => new Promise(() => {})) // never resolves
  const started = Date.now()
  expect((await getImages(7)).length).toBeGreaterThan(1)
  expect(Date.now() - started).toBeLessThan(2500)
  expect(fetchMock).not.toHaveBeenCalled()
})
