import { fireEvent, screen, waitFor } from '@testing-library/react'
import i18n from '../i18n'
import { setTokenProvider } from '../lib/api'
import { deleteApiKey, saveApiKey } from '../lib/keyStore'
import { deleteAllChats, loadChat, saveChat } from '../teacher/chatStore'
import { renderApp, signInStored, testUser } from '../test/helpers'

let status: number
let fetchMock: ReturnType<typeof vi.fn>
const reports = () => fetchMock.mock.calls.filter((c) => String(c[0]).endsWith('/report'))

beforeEach(async () => {
  localStorage.clear()
  await deleteAllChats()
  await i18n.changeLanguage('mn')
  signInStored()
  await saveApiKey('AIzaSy-report-test-key', testUser.id)
  localStorage.setItem('monphy.ai.source', 'own')
  localStorage.setItem('monphy.session', testUser.id)
  await saveChat(testUser.id, [
    { id: '1', role: 'user', text: 'Өмнөх асуулт', createdAt: 1 },
    { id: '2', role: 'model', text: 'Өмнөх хариу', createdAt: 2 },
    {
      id: '3',
      role: 'user',
      text: 'Гүйдлийг ол',
      attachments: [{ kind: 'image', mimeType: 'image/jpeg', data: 'U0VDUkVU' }],
      createdAt: 3,
    },
    { id: '4', role: 'model', text: 'Хариу нь 2 А', createdAt: 4 },
    { id: '5', role: 'model', text: '', error: 'server', createdAt: 5 },
  ])
  status = 200
  fetchMock = vi.fn(async () => new Response('{"ok":true}', { status }))
  vi.stubGlobal('fetch', fetchMock)
  vi.stubEnv('VITE_API_BASE_URL', '/api')
})
afterEach(async () => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  setTokenProvider(async () => null)
  await deleteApiKey()
})

const openLast = async () => {
  await screen.findByText('Хариу нь 2 А')
  const buttons = screen.getAllByRole('button', { name: 'Алдаа мэдэгдэх' })
  expect(buttons).toHaveLength(2) // not under the failed answer
  fireEvent.click(buttons[1])
}

test('nothing is sent before the student picks a reason and agrees; the photo is never sent', async () => {
  renderApp('/teacher')
  await openLast()
  expect(screen.getByText(/Нэр, имэйл, зургийг тань илгээхгүй/)).toBeInTheDocument()
  const agree = screen.getByRole('button', { name: 'Зөвшөөрч илгээх' })
  expect(agree).toBeDisabled()
  fireEvent.click(screen.getByRole('button', { name: 'Хариу буруу' }))
  expect(reports()).toHaveLength(0)

  fireEvent.click(agree)
  expect(await screen.findByText(/мэдэгдлийг хүлээн авлаа/)).toBeInTheDocument()
  expect(reports()).toHaveLength(1)
  const init = reports()[0][1] as RequestInit
  expect(init.method).toBe('POST')
  expect(JSON.parse(init.body as string)).toEqual({
    reason: 'wrong',
    grade: 9,
    style: 'steps',
    photo: true,
    question: 'Гүйдлийг ол',
    answer: 'Хариу нь 2 А',
  })
  expect(init.body).not.toContain('U0VDUkVU')
  // Remembered: it can't be sent twice, also after opening the app again
  await waitFor(async () =>
    expect((await loadChat(testUser.id)).find((m) => m.id === '4')?.reported).toBe(true),
  )
})

test('Cancel sends nothing; a failure says so and can be tried again', async () => {
  renderApp('/teacher')
  await openLast()
  fireEvent.click(screen.getByRole('button', { name: 'Болих' }))
  expect(screen.queryByText('Юу буруу байна?')).not.toBeInTheDocument()

  await openLast()
  status = 500
  fireEvent.click(screen.getByRole('button', { name: 'Ойлгомжгүй' }))
  fireEvent.click(screen.getByRole('button', { name: 'Зөвшөөрч илгээх' }))
  expect(await screen.findByText(/Илгээж чадсангүй/)).toBeInTheDocument()
  status = 429
  fireEvent.click(screen.getByRole('button', { name: 'Зөвшөөрч илгээх' }))
  expect(await screen.findByText(/Маргааш дахин/)).toBeInTheDocument()
})
