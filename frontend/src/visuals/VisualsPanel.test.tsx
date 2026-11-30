import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import i18n from '../i18n'
import { deleteApiKey, saveApiKey } from '../lib/keyStore'
import { deleteAllChats } from '../teacher/chatStore'
import { renderApp, signInStored, testUser } from '../test/helpers'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const answer = (text: string) =>
  json({ candidates: [{ content: { parts: [{ text }] }, finishReason: 'STOP' }] })

let handler: (
  url: string,
  body: { contents?: { parts: { text: string }[] }[]; generationConfig?: unknown },
) => Response
let fetchMock: ReturnType<typeof vi.fn>

beforeEach(async () => {
  localStorage.clear()
  await deleteApiKey()
  await deleteAllChats()
  await i18n.changeLanguage('mn')
  signInStored()
  await saveApiKey('AIzaSy-visual-test', testUser.id)
  handler = () =>
    answer(
      '```svg\n<svg viewBox="0 0 800 500"><rect width="800" height="500" fill="#fff"/><text x="10" y="20">F = ma</text></svg>\n```',
    )
  fetchMock = vi.fn(async (url: string, init?: RequestInit) =>
    handler(url, init?.body ? JSON.parse(init.body as string) : {}),
  )
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => vi.unstubAllGlobals())

const openVisualsTab = async () => {
  renderApp('/formulas/mechanics/mechanics-newton-2?tab=visuals')
  return screen.findByRole('region', { name: 'Дүрслэл' })
}

test('formula page has a Visuals tab with the formula as the topic', async () => {
  renderApp('/formulas/mechanics/mechanics-newton-2')
  fireEvent.click(await screen.findByRole('tab', { name: 'Дүрслэл' }))
  const panel = await screen.findByRole('region', { name: 'Дүрслэл' })
  expect(
    ((await within(panel).findByLabelText('Юуг дүрслэх вэ?')) as HTMLTextAreaElement).value,
  ).toContain('Ньютоны II хууль: F = m a')
  fireEvent.click(screen.getByRole('tab', { name: 'Томьёо' }))
  expect(await screen.findByTestId('formula-display')).toBeInTheDocument()
})

test('diagram: asks Gemini, shows the sanitized SVG through <img>, with downloads', async () => {
  handler = () =>
    answer(
      '```svg\n<svg viewBox="0 0 800 500" onload="alert(1)"><script>steal()</script><rect width="800" height="500" fill="#fff"/><text x="10" y="20">F = ma</text></svg>\n```',
    )
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('button', { name: 'Схем зурах' }))
  const img = await within(panel).findByTestId('diagram')
  expect(img.tagName).toBe('IMG')
  const svg = decodeURIComponent(img.getAttribute('src')!.split(',')[1])
  expect(svg).toContain('F = ma')
  expect(svg).not.toMatch(/onload|script|steal|alert/)
  expect(within(panel).getByRole('button', { name: 'SVG татах' })).toBeInTheDocument()
  expect(within(panel).getByRole('button', { name: 'PNG татах' })).toBeInTheDocument()

  const body = JSON.parse((fetchMock.mock.calls[0][1] as RequestInit).body as string)
  expect(body.contents[0].parts[0].text).toContain('Ньютоны II хууль')
  expect(body.contents[0].parts[0].text).toContain('Mongolian')
  expect(body.systemInstruction.parts[0].text).toContain('MonPhy physics illustrator')
})

test('diagram: bad answer → clear error → Try again works', async () => {
  handler = () => answer('Sorry, I cannot draw that.')
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('button', { name: 'Схем зурах' }))
  expect(await within(panel).findByRole('alert')).toHaveTextContent(
    'Gemini зөв схем зураг буцаасангүй',
  )
  handler = () => answer('<svg viewBox="0 0 10 10"><circle r="3"/></svg>')
  fireEvent.click(within(panel).getByRole('button', { name: 'Дахин оролдох' }))
  expect(await within(panel).findByTestId('diagram')).toBeInTheDocument()
})

test('animation: Gemini result runs in the sandboxed iframe with the CSP', async () => {
  handler = () =>
    answer(
      '```html\n<!doctype html><html><body><canvas></canvas><script>window.MONPHY={params:[]}</script></body></html>\n```',
    )
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('tab', { name: 'Хөдөлгөөнт дүрс' }))
  fireEvent.click(within(panel).getByRole('button', { name: 'Хөдөлгөөнт дүрс бүтээх' }))
  const frame = await within(panel).findByTestId('animation-frame')
  expect(frame.getAttribute('sandbox')).toBe('allow-scripts')
  expect(frame.getAttribute('srcdoc')).toContain('Content-Security-Policy')
  expect(frame.getAttribute('srcdoc')).toContain('window.MONPHY={params:[]}')
  expect(within(panel).queryByText(/бэлэн жишээг үзүүлж/)).not.toBeInTheDocument()
})

test('animation: when Gemini fails, a ready-made example is shown instead', async () => {
  handler = () => json({ error: { code: 503 } }, 503)
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('tab', { name: 'Хөдөлгөөнт дүрс' }))
  fireEvent.click(within(panel).getByRole('button', { name: 'Хөдөлгөөнт дүрс бүтээх' }))
  expect(
    await within(panel).findByText(/бэлэн жишээг үзүүлж байна/, {}, { timeout: 5000 }),
  ).toBeInTheDocument()
  expect(within(panel).getByTestId('animation-frame').getAttribute('srcdoc')).toContain(
    'window.SIM',
  )
})

test('illustration: friendly message when the account has no image model', async () => {
  handler = (url) =>
    url.includes('/models?')
      ? json({
          models: [
            { name: 'models/gemini-flash-latest', supportedGenerationMethods: ['generateContent'] },
          ],
        })
      : answer('x')
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('tab', { name: 'AI зураг' }))
  fireEvent.click(within(panel).getByRole('button', { name: 'Зураг үүсгэх' }))
  expect(await within(panel).findByRole('alert')).toHaveTextContent('зураг үүсгэх боломжгүй')
  expect(within(panel).getByRole('alert')).toHaveTextContent('бүх бүртгэл дээр ажилладаг')
})

test('illustration: uses an image model when available and shows the picture', async () => {
  handler = (url, body) => {
    if (url.includes('/models?'))
      return json({
        models: [
          { name: 'models/gemini-flash-image', supportedGenerationMethods: ['generateContent'] },
        ],
      })
    expect(url).toContain('/models/gemini-flash-image:generateContent')
    expect(body.generationConfig).toEqual({ responseModalities: ['TEXT', 'IMAGE'] })
    return json({
      candidates: [
        {
          content: {
            parts: [{ text: 'here' }, { inlineData: { mimeType: 'image/png', data: 'iVBORw0K' } }],
          },
        },
      ],
    })
  }
  const panel = await openVisualsTab()
  fireEvent.click(await within(panel).findByRole('tab', { name: 'AI зураг' }))
  fireEvent.click(within(panel).getByRole('button', { name: 'Зураг үүсгэх' }))
  await waitFor(() =>
    expect(within(panel).getByRole('img').getAttribute('src')).toBe(
      'data:image/png;base64,iVBORw0K',
    ),
  )
})

test('examples work without a Gemini key; the suggested sample matches the formula', async () => {
  await deleteApiKey()
  renderApp('/formulas/oscillations/oscillations-pendulum?tab=visuals')
  const panel = await screen.findByRole('region', { name: 'Дүрслэл' })
  expect(await within(panel).findByRole('tab', { name: 'Бэлэн жишээ' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  expect(within(panel).getByRole('button', { name: 'Математик дүүжин' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  fireEvent.click(within(panel).getByRole('tab', { name: 'Схем зураг' }))
  expect(within(panel).getByText(/Gemini-ээ холбоно уу/)).toBeInTheDocument()
})

test('Teacher chat has a Visualize button that opens the visuals for the question', async () => {
  renderApp('/teacher')
  fireEvent.change(await screen.findByLabelText('Асуулт'), { target: { value: 'Гэрлийн хугарал' } })
  fireEvent.click(screen.getByRole('button', { name: 'Дүрслэх' }))
  const dialog = await screen.findByRole('dialog', { name: 'Дүрслэл' })
  expect(await within(dialog).findByLabelText('Юуг дүрслэх вэ?')).toHaveValue('Гэрлийн хугарал')
  fireEvent.click(within(dialog).getByRole('tab', { name: 'Бэлэн жишээ' }))
  expect(within(dialog).getByRole('button', { name: 'Гэрлийн хугарал' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  fireEvent.click(within(dialog).getByRole('button', { name: 'Хаах' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
