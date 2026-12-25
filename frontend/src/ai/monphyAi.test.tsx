import { cleanup, fireEvent, screen, waitFor, within } from '@testing-library/react'
import i18n from '../i18n'
import { deleteApiKey, saveApiKey } from '../lib/keyStore'
import { setUsage, type Usage } from '../lib/usage'
import { deleteAllChats } from '../teacher/chatStore'
import { makeIdToken, renderApp, signInStored, TEST_CLIENT_ID, testUser } from '../test/helpers'

// A signed-in student whose Google token can always be refreshed silently
vi.mock('../auth/google', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../auth/google')>()),
  getGoogleClientId: () => TEST_CLIENT_ID,
  silentIdToken: vi.fn(async () => makeIdToken()),
}))

const AI = 'https://ai.monphy.test'
const API = 'https://api.monphy.test'

const usage = (o: Partial<Usage> = {}, questionsUsed = 0): Usage => ({
  plan: 'free',
  until: null,
  questions: { used: questionsUsed, limit: 10, resetsAt: '2026-12-05T16:00:00.000Z' },
  animations: { used: 0, limit: 0, resetsAt: '2026-12-31T16:00:00.000Z' },
  ...o,
})

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const sse = (...events: unknown[]) =>
  new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(''), {
    status: 200,
    headers: { 'Content-Type': 'text/event-stream' },
  })

let aiReply: () => Response
let usageNow: Usage
let fetchMock: ReturnType<typeof vi.fn>
const aiCalls = () =>
  fetchMock.mock.calls.filter((c) => String(c[0]) === AI) as unknown as [string, RequestInit][]

beforeEach(async () => {
  localStorage.clear()
  setUsage(null)
  await deleteApiKey()
  await deleteAllChats()
  await i18n.changeLanguage('mn')
  signInStored()
  vi.stubEnv('VITE_AI_URL', AI)
  vi.stubEnv('VITE_API_BASE_URL', API)
  usageNow = usage()
  aiReply = () => sse({ t: 'Хүч бол ' }, { t: 'түлхэлт.' }, { done: true, usage: usage({}, 3) })
  fetchMock = vi.fn(async (url: string) => {
    if (url === AI) return aiReply()
    if (url === `${API}/usage`) return json(usageNow)
    return json({ error: 'not_found' }, 404) // content APIs: the app falls back to built-in data
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

async function ask(text: string) {
  fireEvent.change(await screen.findByLabelText('Асуулт'), { target: { value: text } })
  const send = screen.getByRole('button', { name: 'Илгээх' })
  await waitFor(() => expect(send).toBeEnabled())
  fireEvent.click(send)
}

test('no key needed: the AI Teacher answers through MonPhy AI and shows questions left', async () => {
  renderApp('/teacher')
  expect(await screen.findByRole('link', { name: /Өнөөдөр 10-аас 10 асуулт/ })).toHaveTextContent(
    '10/10 асуулт',
  )
  await ask('Хүч гэж юу вэ?')
  expect(await screen.findByText(/Хүч бол түлхэлт\./)).toBeInTheDocument()
  expect(await screen.findByText('7/10 асуулт')).toBeInTheDocument()

  const [, init] = aiCalls()[0]
  const body = JSON.parse(init.body as string)
  // Only safe choices + the conversation; the server builds the instructions
  expect(body).toEqual({
    kind: 'chat',
    grade: 9,
    difficulty: 'easy',
    style: 'steps',
    contents: [{ role: 'user', parts: [{ text: 'Хүч гэж юу вэ?' }] }],
  })
  const headers = init.headers as Record<string, string>
  expect(headers.Authorization).toMatch(/^Bearer /)
  expect(JSON.stringify(init)).not.toMatch(/AIza|x-goog-api-key|systemInstruction/)
})

test('sign-in expired: the message has a "Sign in again" button that goes to the sign-in page', async () => {
  aiReply = () => json({ error: 'unauthorized' }, 401)
  renderApp('/teacher')
  await ask('Даралт гэж юу вэ?')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent('Дахин нэвтэрнэ үү.')
  fireEvent.click(within(alert).getByRole('button', { name: 'Дахин нэвтрэх' }))
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('MonPhy')
  expect(localStorage.getItem('monphy.profile')).toBeNull()
})

test('daily limit: clear message with a link to the plans, and sending stops', async () => {
  aiReply = () => json({ error: 'limit', usage: usage({}, 10) }, 429)
  renderApp('/teacher')
  await ask('Даралт гэж юу вэ?')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent('Өнөөдрийн асуулт дууслаа')
  expect(within(alert).getByRole('link', { name: 'Багцууд' })).toHaveAttribute('href', '/plans')
  // the composer also says so (from the usage the server sent back)
  expect(
    (await screen.findAllByRole('status')).some((el) =>
      el.textContent?.includes('Өнөөдрийн асуулт дууслаа'),
    ),
  ).toBe(true)
  await waitFor(() => expect(screen.getByRole('button', { name: 'Илгээх' })).toBeDisabled())
})

test('free questions used up for everyone today: "come back tomorrow" and a link to the plans', async () => {
  aiReply = () => json({ error: 'free_cap', usage: usage({}, 2) }, 429)
  renderApp('/teacher')
  await ask('Энерги гэж юу вэ?')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent('Маргааш дахин ирээрэй')
  expect(within(alert).getByRole('link', { name: 'Багцууд' })).toHaveAttribute('href', '/plans')
})

test('Pro money limit reached: "this month\'s limit is used up", sending stops', async () => {
  const proUsedUp = usage(
    {
      plan: 'pro',
      until: '2027-01-05T00:00:00.000Z',
      questions: { used: 3, limit: 30, resetsAt: '2026-12-05T16:00:00.000Z' },
      animations: { used: 0, limit: 30, resetsAt: '2026-12-31T16:00:00.000Z' },
      budget: { used: 4_500_000, limit: 4_500_000, resetsAt: '2026-12-31T16:00:00.000Z' },
    },
    3,
  )
  aiReply = () => json({ error: 'budget', usage: proUsedUp }, 429)
  renderApp('/teacher')
  await ask('Даралт гэж юу вэ?')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent(
    'Энэ удаагийн төлбөрийн AI хэрэглээний хязгаар дууслаа. Дараагийн төлсөн сард шинэчлэгдэнэ.',
  )
  expect(within(alert).getByRole('link', { name: 'Багцууд' })).toBeInTheDocument()
  await waitFor(() => expect(screen.getByRole('button', { name: 'Илгээх' })).toBeDisabled())
})

test("plans screen shows this month's AI use as a percentage", async () => {
  usageNow = usage({
    plan: 'max',
    until: '2027-01-05T00:00:00.000Z',
    questions: { used: 0, limit: 80, resetsAt: '2026-12-05T16:00:00.000Z' },
    animations: { used: 0, limit: 100, resetsAt: '2026-12-31T16:00:00.000Z' },
    budget: { used: 8_680_000, limit: 14_000_000, resetsAt: '2026-12-31T16:00:00.000Z' },
  })
  renderApp('/plans')
  expect(await screen.findByText('Энэ сарын AI хэрэглээ: 62%')).toBeInTheDocument()
  expect(screen.getByRole('progressbar', { name: 'Энэ сарын AI хэрэглээ' })).toHaveAttribute(
    'aria-valuenow',
    '62',
  )
})

test('plans screen: three monthly plans, the current one marked, and the student id', async () => {
  usageNow = usage(
    {
      plan: 'pro',
      until: '2027-01-05T00:00:00.000Z',
      questions: { used: 4, limit: null, resetsAt: '2026-12-05T16:00:00.000Z', period: 'day' },
      animations: { used: 2, limit: 30, resetsAt: '2026-12-31T16:00:00.000Z' },
      best: { used: 40, limit: 200, resetsAt: '2026-12-31T16:00:00.000Z' },
    },
    4,
  )
  renderApp('/plans')
  expect(await screen.findByText('Таны багц: Pro')).toBeInTheDocument()
  // Pro has no question count: only the monthly hard questions, animations and money limit
  expect(screen.queryByText(/Өнөөдөр:/)).toBeNull()
  expect(screen.getByText('Энэ сар: 30-аас 28 хөдөлгөөнт дүрс үлдсэн')).toBeInTheDocument()
  expect(
    screen.getByText('Шинэ Gemini Flash: энэ сард 200-аас 160 асуулт үлдсэн'),
  ).toBeInTheDocument()
  const cards = screen.getAllByRole('listitem').filter((li) => li.querySelector('h2'))
  expect(cards.map((c) => c.querySelector('h2')?.textContent)).toEqual(['Үнэгүй', 'Pro', 'Max'])
  expect(cards[1]).toHaveAttribute('aria-current', 'true')
  expect(cards[1]).toHaveTextContent('15,000₮ / сар')
  expect(cards[2]).toHaveTextContent('30,000₮ / сар')
  expect(cards[1]).not.toHaveTextContent('Өдөрт')
  expect(cards[2]).not.toHaveTextContent('Өдөрт')
  expect(cards[2]).toHaveTextContent('Сард 100 хөдөлгөөнт дүрс')
  expect(cards[0]).toHaveTextContent('Энгийн Gemini загвар')
  expect(cards[1]).toHaveTextContent('Сард 200 хүнд бодлого')
  expect(cards[2]).toHaveTextContent('Сард 400 хүнд бодлого')
  expect(cards[1]).not.toHaveTextContent('Энгийн асуулт тоологдохгүй')
  expect(cards[0]).toHaveTextContent('Сард 10 асуулт')
  expect(screen.getByText(testUser.id)).toBeInTheDocument()
})

test('free plan counts per month: the plans screen says "this month"', async () => {
  usageNow = usage({
    questions: { used: 3, limit: 10, resetsAt: '2026-12-31T16:00:00.000Z', period: 'month' },
  })
  renderApp('/plans')
  expect(await screen.findByText('Энэ сар: 10-аас 7 асуулт үлдсэн')).toBeInTheDocument()
  expect(screen.getByText(/Үнэгүй багцад сард 10 асуулт байна/)).toBeInTheDocument()
})

test('Settings: switching to "my own key" without a key asks to connect, with a way back', async () => {
  renderApp('/settings')
  fireEvent.click(await screen.findByRole('radio', { name: /Өөрийн Gemini түлхүүр/ }))
  expect(localStorage.getItem('monphy.ai.source')).toBe('own')
  cleanupAndRender('/teacher')
  expect(await screen.findByLabelText('Таны Gemini API түлхүүр')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'MonPhy AI-г ашиглах' }))
  expect(await screen.findByLabelText('Асуулт')).toBeInTheDocument()
  expect(localStorage.getItem('monphy.ai.source')).toBe('monphy')
})

test('own key chosen and connected: goes straight to Google, MonPhy AI is not called', async () => {
  localStorage.setItem('monphy.ai.source', 'own')
  await saveApiKey('AIzaSy-own-key-test', testUser.id)
  fetchMock.mockImplementation(async (url: string) =>
    url.startsWith('https://generativelanguage.googleapis.com')
      ? sse({ candidates: [{ content: { parts: [{ text: 'Өөрийн түлхүүрээр.' }] } }] })
      : json({ error: 'not_found' }, 404),
  )
  renderApp('/teacher')
  await ask('Сайн уу')
  expect(await screen.findByText('Өөрийн түлхүүрээр.')).toBeInTheDocument()
  expect(aiCalls()).toHaveLength(0)
  expect(screen.queryByText(/асуулт$/)).not.toBeInTheDocument() // no counter with own key
})

test('visuals on the free plan: no image tab, animations point to the plans', async () => {
  renderApp('/formulas/dynamics/dynamics-01?tab=visuals')
  const panel = await screen.findByRole('region', { name: 'Дүрслэл' })
  expect(within(panel).getAllByRole('tab')).toHaveLength(3) // image generation needs your own key
  fireEvent.click(within(panel).getAllByRole('tab')[1])
  expect(
    await within(panel).findByText(/Хөдөлгөөнт дүрс Pro, Max багцад байдаг\./),
  ).toBeInTheDocument()
  expect(within(panel).getByRole('link', { name: 'Багцууд' })).toHaveAttribute('href', '/plans')
  // nothing to press, nothing sent
  expect(within(panel).queryByRole('button', { name: /хөдөлгөөнт/i })).not.toBeInTheDocument()
  expect(aiCalls()).toHaveLength(0)
})

test('visuals: a diagram goes through MonPhy AI as a question', async () => {
  aiReply = () =>
    sse(
      { t: '```svg\n<svg viewBox="0 0 800 500"><rect width="800" height="500" fill="#fff"/>' },
      { t: '<text x="10" y="20">F = ma</text></svg>\n```' },
      { done: true, usage: usage({}, 1) },
    )
  renderApp('/formulas/dynamics/dynamics-01?tab=visuals')
  const panel = await screen.findByRole('region', { name: 'Дүрслэл' })
  fireEvent.click(await within(panel).findByRole('button', { name: /схем/i }))
  expect(await within(panel).findByRole('img')).toBeInTheDocument()
  expect(JSON.parse(aiCalls()[0][1].body as string)).toEqual({
    kind: 'diagram',
    lang: 'mn',
    topic: expect.stringContaining('Ньютоны II хууль'),
  })
})

/** Render a second screen in the same test. */
function cleanupAndRender(path: string) {
  cleanup()
  renderApp(path)
}

test('home: the AI button works without an own Gemini key', async () => {
  renderApp('/home')
  const button = screen.getByRole('button', { name: 'AI багш' })
  expect(button).toBeEnabled()
  expect(screen.queryByText('Эхлээд Gemini-ээ холбоно уу')).not.toBeInTheDocument()
  fireEvent.click(button)
  expect(await screen.findByRole('heading', { name: 'AI багш' })).toBeInTheDocument()
})
