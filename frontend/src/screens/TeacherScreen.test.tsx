import { act, cleanup, fireEvent, screen, waitFor, within } from '@testing-library/react'
import i18n from '../i18n'
import { deleteApiKey, saveApiKey } from '../lib/keyStore'
import { deleteAllChats, loadChat } from '../teacher/chatStore'
import { renderApp, signInStored, testUser } from '../test/helpers'

vi.mock('../teacher/imageData', () => ({
  imageFromUrl: vi.fn(async () => ({ mimeType: 'image/jpeg', data: 'R0FMTEVSWQ==' })),
  imageFromFile: vi.fn(async () => ({ mimeType: 'image/jpeg', data: 'UEhPVE8=' })),
}))

const KEY = 'AIzaSy-teacher-test-key'

type Reply = string[] | { error: number; body?: unknown } | 'network' | { sse: string[] }

const sseEvents = (chunks: string[]) =>
  chunks.map(
    (text) => `data: ${JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] })}\n\n`,
  )

function sseResponse(events: string[]) {
  const enc = new TextEncoder()
  return new Response(
    new ReadableStream({
      start(c) {
        for (const e of events) c.enqueue(enc.encode(e))
        c.close()
      },
    }),
    { status: 200, headers: { 'Content-Type': 'text/event-stream' } },
  )
}

let replies: Reply[]
let fetchMock: ReturnType<typeof vi.fn>
const bodies = () =>
  fetchMock.mock.calls.map((c) => JSON.parse((c[1] as RequestInit).body as string))

beforeEach(async () => {
  localStorage.clear()
  await deleteApiKey()
  await deleteAllChats()
  await i18n.changeLanguage('mn')
  signInStored()
  await saveApiKey(KEY, testUser.id)
  replies = []
  fetchMock = vi.fn(async () => {
    const r = replies.shift() ?? ['OK']
    if (r === 'network') throw new TypeError('Failed to fetch')
    if (Array.isArray(r)) return sseResponse(sseEvents(r))
    if ('sse' in r) return sseResponse(r.sse)
    return new Response(JSON.stringify(r.body ?? { error: { code: r.error } }), {
      status: r.error,
      headers: { 'Content-Type': 'application/json' },
    })
  })
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => vi.unstubAllGlobals())

const input = () => screen.findByLabelText('Асуулт')
async function ask(text: string) {
  fireEvent.change(await input(), { target: { value: text } })
  const send = screen.getByRole('button', { name: 'Илгээх' })
  await waitFor(() => expect(send).toBeEnabled()) // history finished loading
  fireEvent.click(send)
}
const teacherBubbles = () => screen.getAllByRole('listitem', { name: 'MonPhy багш' })

test('without a Gemini key it shows the Connect Gemini screen', async () => {
  await deleteApiKey()
  renderApp('/teacher')
  expect(await screen.findByText(/өөрийн Gemini-г холбоно уу/)).toBeInTheDocument()
  expect(screen.getByLabelText('Таны Gemini API түлхүүр')).toBeInTheDocument()
})

test('streams a Markdown + KaTeX answer straight from Gemini with the teacher instruction', async () => {
  replies = [['**Даралт** нь ', 'нэгж талбайд үйлчлэх хүч: $p = \\frac{F}{S}$.']]
  renderApp('/teacher')
  expect(await screen.findByText('Сайн уу! Би MonPhy багш.')).toBeInTheDocument()

  await ask('Даралт гэж юу вэ?')

  expect(await screen.findByText('Даралт гэж юу вэ?')).toBeInTheDocument()
  const answer = await waitFor(() => {
    const b = teacherBubbles().at(-1)!
    expect(b.querySelector('strong')?.textContent).toBe('Даралт')
    return b
  })
  expect(answer.querySelector('.katex')).not.toBeNull()

  const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit]
  expect(url).toMatch(
    /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/.+:streamGenerateContent\?alt=sse$/,
  )
  expect(url).not.toContain(KEY)
  expect((init.headers as Record<string, string>)['x-goog-api-key']).toBe(KEY)
  const body = bodies()[0]
  expect(body.systemInstruction.parts[0].text).toContain('You are MonPhy Teacher')
  expect(body.systemInstruction.parts[0].text).toContain('grade 9')
  expect(body.contents.at(-1)).toEqual({ role: 'user', parts: [{ text: 'Даралт гэж юу вэ?' }] })
})

test('grade and level selectors change what is sent; the follow-up includes history', async () => {
  replies = [['A1'], ['A2']]
  renderApp('/teacher')
  fireEvent.change(await screen.findByLabelText('Анги'), { target: { value: '7' } })
  fireEvent.click(screen.getByRole('button', { name: 'Хялбар' }))
  await ask('Q1')
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('A1'))
  fireEvent.click(screen.getByRole('button', { name: 'Хэцүү' }))
  await ask('Q2')
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('A2'))

  const [b1, b2] = bodies()
  expect(b1.systemInstruction.parts[0].text).toContain('grade 7')
  expect(b1.systemInstruction.parts[0].text).toContain('Level: EASY')
  expect(b2.systemInstruction.parts[0].text).toContain('Level: HARD')
  expect(b2.contents).toEqual([
    { role: 'user', parts: [{ text: 'Q1' }] },
    { role: 'model', parts: [{ text: 'A1' }] },
    { role: 'user', parts: [{ text: 'Q2' }] },
  ])
  expect(JSON.parse(localStorage.getItem('monphy.teacher.settings')!)).toEqual({
    grade: 7,
    difficulty: 'hard',
    style: 'steps',
  })
})

test('answer style buttons: "Answers only" changes the instruction and is remembered', async () => {
  replies = [['Хариу: A']]
  renderApp('/teacher')
  const group = await screen.findByRole('group', { name: 'Хариултын хэлбэр' })
  expect(within(group).getByRole('button', { name: 'Бодолт' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  fireEvent.click(within(group).getByRole('button', { name: 'Хариу' }))
  await ask('1-р бодлого')
  expect(
    await screen.findByText((_, el) => el?.tagName === 'P' && el.textContent === 'Хариу: A'),
  ).toBeInTheDocument()
  const sent = bodies().find((b) => b.systemInstruction)
  expect(sent.systemInstruction.parts[0].text).toContain('Style: ANSWERS ONLY')
  expect(JSON.parse(localStorage.getItem('monphy.teacher.settings')!).style).toBe('answer')
})

test('"Make an animation" under an answer opens the animation tab for that problem', async () => {
  replies = [['$a = 5$ м/с²']]
  renderApp('/teacher')
  await ask('2 кг биед 10 Н хүч үйлчилбэл хурдатгал?')
  fireEvent.click(await screen.findByRole('button', { name: /Хөдөлгөөнт дүрс болгох/ }))
  const dialog = await screen.findByRole('dialog', { name: 'Дүрслэл' })
  expect(within(dialog).getByRole('tab', { name: 'Хөдөлгөөнт дүрс' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  expect((within(dialog).getByLabelText('Юуг дүрслэх вэ?') as HTMLTextAreaElement).value).toBe(
    '2 кг биед 10 Н хүч үйлчилбэл хурдатгал?',
  )
})

test('only one quick button is left: "Similar problem" sends its text plus what the student typed', async () => {
  replies = [['Шинэ бодлого: ...']]
  renderApp('/teacher')
  fireEvent.change(await input(), { target: { value: 'F = ma' } })
  for (const gone of ['Бодлого бодох', 'Энгийнээр тайлбарла', 'Хариуг минь шалга', 'Дунд'])
    expect(screen.queryByRole('button', { name: gone })).not.toBeInTheDocument()
  const similar = screen.getByRole('button', { name: 'Төстэй бодлого' })
  await waitFor(() => expect(similar).toBeEnabled())
  fireEvent.click(similar)
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Шинэ бодлого'))
  expect(bodies()[0].contents.at(-1).parts[0].text).toBe(
    'Үүнтэй төстэй өөр нэг бодлого өгнө үү (хариуг нь эхлээд битгий хэлээрэй).\n\nF = ma',
  )
})

test('blocked answer → friendly message → Try again works', async () => {
  replies = [
    { sse: [`data: ${JSON.stringify({ promptFeedback: { blockReason: 'SAFETY' } })}\n\n`] },
    ['Өөрөөр тайлбарлая.'],
  ]
  renderApp('/teacher')
  await ask('Асуулт')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent('Gemini энэ асуултад хариулахаас татгалзлаа')
  fireEvent.click(within(alert).getByRole('button', { name: 'Дахин оролдох' }))
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Өөрөөр тайлбарлая.'))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  // the failed answer is not sent back to Gemini
  expect(bodies()[1].contents).toEqual([{ role: 'user', parts: [{ text: 'Асуулт' }] }])
})

test.each([
  ['network', 'network' as Reply, 'Интернэт холболтоо шалгаад'],
  ['quota', { error: 429 } as Reply, 'Үнэгүй хязгаар дууссан'],
  ['empty answer', [] as Reply, 'Gemini хариу өгсөнгүй'],
])('%s error is shown kindly and never crashes', async (_n, reply, text) => {
  replies = [reply]
  renderApp('/teacher')
  await ask('Асуулт')
  expect(await screen.findByRole('alert')).toHaveTextContent(text)
  expect(screen.getByLabelText('Асуулт')).toBeEnabled()
})

test('offline: shows a notice and disables sending', async () => {
  const spy = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
  renderApp('/teacher')
  expect(await screen.findByText(/AI багшид интернэт хэрэгтэй/)).toBeInTheDocument()
  fireEvent.change(await input(), { target: { value: 'Q' } })
  expect(screen.getByRole('button', { name: 'Илгээх' })).toBeDisabled()
  spy.mockRestore()
})

test('history is saved on the device, restored, and can be deleted', async () => {
  replies = [['Хадгалагдсан хариу']]
  renderApp('/teacher')
  await ask('Санах уу?')
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Хадгалагдсан хариу'))
  await waitFor(async () => expect((await loadChat(testUser.id)).length).toBe(2))

  cleanup()
  renderApp('/teacher')
  expect(await screen.findByText('Санах уу?')).toBeInTheDocument()
  expect(screen.getByText('Хадгалагдсан хариу')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Түүх устгах' }))
  fireEvent.click(screen.getByRole('button', { name: 'Тийм, устгах' }))
  expect(await screen.findByText('Сайн уу! Би MonPhy багш.')).toBeInTheDocument()
  expect(await loadChat(testUser.id)).toEqual([])
})

test('opened from a formula: the formula is attached and sent as context', async () => {
  replies = [['Тайлбар']]
  renderApp({
    pathname: '/teacher',
    state: { attach: { kind: 'formula', formulaId: 'dynamics-01' } },
  })
  expect(await screen.findByText('Ньютоны II хууль')).toBeInTheDocument()
  await ask('Энгийнээр тайлбарлаач')
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Тайлбар'))
  const parts = bodies()[0].contents[0].parts
  expect(parts[0].text).toContain('Томьёо: Ньютоны II хууль')
  expect(parts[0].text).toContain('$$\\vec{F} = m \\vec{a}$$')
  expect(parts[1]).toEqual({ text: 'Энгийнээр тайлбарлаач' })
})

test('opened from a gallery image: the image is attached as inline data with its caption', async () => {
  replies = [['Энэ бол хурд']]
  renderApp({ pathname: '/teacher', state: { attach: { kind: 'image', imageId: '7-sound-01' } } })
  expect(await screen.findByRole('img', { name: '3.1 Дуу авиа үүсэх' })).toBeInTheDocument()
  const simple = await screen.findByRole('button', { name: 'Төстэй бодлого' })
  await waitFor(() => expect(simple).toBeEnabled())
  fireEvent.click(simple)
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Энэ бол хурд'))
  const parts = bodies()[0].contents[0].parts
  expect(parts[0].text).toContain('Хавсаргасан зураг (MonPhy сангаас): 3.1 Дуу авиа үүсэх')
  expect(parts[1]).toEqual({ inlineData: { mimeType: 'image/jpeg', data: 'R0FMTEVSWQ==' } })
})

test('student photo: attach, remove, attach again and send', async () => {
  replies = [['Зургийг харлаа']]
  renderApp('/teacher')
  const file = new File([new Uint8Array([1, 2, 3])], 'problem.jpg', { type: 'image/jpeg' })
  const picker = await screen.findByTestId('photo-input')
  await act(async () => fireEvent.change(picker, { target: { files: [file] } }))
  fireEvent.click(await screen.findByRole('button', { name: 'Хавсралтыг хасах' }))
  expect(screen.queryByRole('button', { name: 'Хавсралтыг хасах' })).not.toBeInTheDocument()
  await act(async () => fireEvent.change(picker, { target: { files: [file] } }))
  await ask('Бодоорой')
  await waitFor(() => expect(teacherBubbles().at(-1)).toHaveTextContent('Зургийг харлаа'))
  expect(bodies()[0].contents[0].parts[1]).toEqual({
    inlineData: { mimeType: 'image/jpeg', data: 'UEhPVE8=' },
  })
})

test('signing out deletes the chat history from the device', async () => {
  replies = [['A']]
  renderApp('/teacher')
  await ask('Q')
  await waitFor(async () => expect((await loadChat(testUser.id)).length).toBe(2))
  fireEvent.click(screen.getAllByRole('link', { name: 'Тохиргоо' })[0])
  fireEvent.click(await screen.findByRole('button', { name: 'Гарах' }))
  await screen.findByRole('heading', { name: 'MonPhy-д тавтай морил' })
  await waitFor(async () => expect(await loadChat(testUser.id)).toEqual([]))
})
