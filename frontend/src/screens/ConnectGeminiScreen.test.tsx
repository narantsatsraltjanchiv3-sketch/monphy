import { fireEvent, screen, waitFor } from '@testing-library/react'
import i18n from '../i18n'
import { deleteApiKey } from '../lib/keyStore'
import { renderApp, signInStored } from '../test/helpers'

const KEY = 'AIzaSy-valid-test-key'
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const MODELS = {
  models: [
    {
      name: 'models/gemini-flash-latest',
      displayName: 'Gemini Flash Latest',
      supportedGenerationMethods: ['generateContent'],
    },
    {
      name: 'models/gemini-pro-latest',
      displayName: 'Gemini Pro Latest',
      supportedGenerationMethods: ['generateContent'],
    },
  ],
}

let fetchMock: ReturnType<typeof vi.fn>

beforeEach(async () => {
  localStorage.clear()
  await deleteApiKey()
  await i18n.changeLanguage('mn')
  fetchMock = vi.fn(async (url: string) => {
    if (url.includes('/models?')) return json(MODELS)
    return json({ candidates: [{ content: { parts: [{ text: 'OK' }] }, finishReason: 'STOP' }] })
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => vi.unstubAllGlobals())

async function connectWith(key: string) {
  fireEvent.change(await screen.findByLabelText('Таны Gemini API түлхүүр'), {
    target: { value: key },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Шалгаад хадгалах' }))
}

test('connect: tests the key with Google, saves it, and unlocks the AI Teacher', async () => {
  signInStored()
  renderApp('/connect-gemini')
  expect(await screen.findByRole('link', { name: /Google AI Studio нээх/ })).toHaveAttribute(
    'href',
    'https://aistudio.google.com/apikey',
  )

  await connectWith(`  ${KEY}  `)
  expect(await screen.findByText('Gemini холбогдлоо')).toBeInTheDocument()

  // tested with a models list + a tiny request, both straight to Google
  const urls = fetchMock.mock.calls.map((c) => String(c[0]))
  expect(urls.every((u) => u.startsWith('https://generativelanguage.googleapis.com/'))).toBe(true)
  expect(urls.some((u) => u.includes(KEY))).toBe(false)
  expect(urls.some((u) => u.includes(':generateContent'))).toBe(true)

  // model picker
  expect(screen.getByLabelText('Загвар')).toHaveValue('gemini-flash-latest')

  // stored encrypted
  expect(localStorage.getItem('monphy.gemini.key')).not.toContain(KEY)

  // Home now has an enabled AI Teacher button
  fireEvent.click(screen.getAllByRole('link', { name: 'Нүүр' })[0])
  await waitFor(() => expect(screen.getByRole('button', { name: 'AI багш' })).toBeEnabled())
})

test('shows a clear error for an invalid key and does not save it', async () => {
  fetchMock.mockImplementation(async () =>
    json(
      {
        error: {
          code: 400,
          message: 'API key not valid.',
          details: [{ reason: 'API_KEY_INVALID' }],
        },
      },
      400,
    ),
  )
  signInStored()
  renderApp('/connect-gemini')
  await connectWith('AIza-wrong')
  expect(await screen.findByRole('alert')).toHaveTextContent('Энэ түлхүүр ажиллахгүй байна')
  expect(localStorage.getItem('monphy.gemini.key')).toBeNull()
})

test('shows the quota message with the wait time', async () => {
  fetchMock.mockImplementation(async (url: string) =>
    url.includes('/models?')
      ? json(MODELS)
      : json({ error: { code: 429, details: [{ retryDelay: '20s' }] } }, 429),
  )
  signInStored()
  renderApp('/connect-gemini')
  await connectWith(KEY)
  const note = await screen.findByText(/Түлхүүр зөв бөгөөд хадгалагдлаа/)
  expect(note).toHaveTextContent('Үнэгүй хязгаар дууссан')
  expect(note).toHaveTextContent('20 секундын дараа')
})

test('empty key → asks for the key without calling Google', async () => {
  signInStored()
  renderApp('/connect-gemini')
  await connectWith('   ')
  expect(await screen.findByRole('alert')).toHaveTextContent('Түлхүүрээ оруулна уу')
  expect(fetchMock).not.toHaveBeenCalled()
})

test('disconnect deletes the key', async () => {
  signInStored()
  renderApp('/connect-gemini')
  await connectWith(KEY)
  fireEvent.click(await screen.findByRole('button', { name: 'Салгаж, түлхүүрийг устгах' }))
  expect(await screen.findByLabelText('Таны Gemini API түлхүүр')).toBeInTheDocument()
  expect(localStorage.getItem('monphy.gemini.key')).toBeNull()
})

test('signing out deletes the key from the device', async () => {
  signInStored()
  renderApp('/connect-gemini')
  await connectWith(KEY)
  await screen.findByText('Gemini холбогдлоо')
  fireEvent.click(screen.getAllByRole('link', { name: 'Тохиргоо' })[0])
  fireEvent.click(await screen.findByRole('button', { name: 'Гарах' }))
  await screen.findByRole('heading', { name: 'MonPhy-д тавтай морил' })
  await waitFor(() => expect(localStorage.getItem('monphy.gemini.key')).toBeNull())
})

test('privacy and free-limit notes are shown', async () => {
  signInStored()
  renderApp('/connect-gemini')
  expect(await screen.findByText('Түлхүүр тань хаана хадгалагдах вэ?')).toBeInTheDocument()
  expect(screen.getByText(/MonPhy-ийн сервер рүү хэзээ ч очдоггүй/)).toBeInTheDocument()
  expect(screen.getByText(/MonPhy танаас ямар ч төлбөр авахгүй/)).toBeInTheDocument()
})

test('Gemini busy (503): tries the next model; if one answers, connects with no warning', async () => {
  const MODELS3 = {
    models: [
      ...MODELS.models,
      {
        name: 'models/gemini-flash-lite-latest',
        displayName: 'Gemini Flash-Lite Latest',
        supportedGenerationMethods: ['generateContent'],
      },
    ],
  }
  fetchMock.mockImplementation(async (url: string) => {
    if (url.includes('/models?')) return json(MODELS3)
    if (url.includes('gemini-flash-latest:'))
      return json(
        { error: { code: 503, status: 'UNAVAILABLE', message: 'The model is overloaded.' } },
        503,
      )
    return json({ candidates: [{ content: { parts: [{ text: 'OK' }] }, finishReason: 'STOP' }] })
  })
  signInStored()
  renderApp('/connect-gemini')
  await connectWith(KEY)
  expect(await screen.findByText('Gemini холбогдлоо')).toBeInTheDocument()
  expect(screen.queryByText(/туршилтын хариу ирсэнгүй/)).not.toBeInTheDocument()
  expect(screen.getByLabelText('Загвар')).not.toHaveValue('gemini-flash-latest')
  // no automatic retries during connect: busy model is called once
  expect(
    fetchMock.mock.calls.filter((c) => String(c[0]).includes('gemini-flash-latest:')).length,
  ).toBe(1)
})

test('Gemini busy on every model: the valid key is still saved, with a clear note and the code', async () => {
  fetchMock.mockImplementation(async (url: string) =>
    url.includes('/models?')
      ? json(MODELS)
      : json({ error: { code: 503, status: 'UNAVAILABLE' } }, 503),
  )
  signInStored()
  renderApp('/connect-gemini')
  await connectWith(KEY)
  expect(await screen.findByText('Gemini холбогдлоо')).toBeInTheDocument()
  expect(screen.getByText(/Түлхүүр зөв бөгөөд хадгалагдлаа/)).toHaveTextContent('(код 503)')
  expect(localStorage.getItem('monphy.gemini.key')).not.toBeNull()
})
