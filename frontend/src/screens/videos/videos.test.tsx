import { fireEvent, screen, within } from '@testing-library/react'
import i18n from '../../i18n'
import { resetVideoLibrary } from '../../content/videoRepo'
import { renderApp, signInStored } from '../../test/helpers'
// The real manifest shipped in public/videos
import manifest from '../../../public/videos/manifest.json'

beforeEach(async () => {
  localStorage.clear()
  resetVideoLibrary()
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify(manifest), { status: 200 })),
  )
  await i18n.changeLanguage('mn')
  signInStored()
})

afterEach(() => vi.unstubAllGlobals())

test('home links to the videos', async () => {
  renderApp('/home')
  expect(await screen.findByRole('link', { name: /Видео хичээл/ })).toHaveAttribute(
    'href',
    '/videos',
  )
})

test('videos home lists every lesson and the career series', async () => {
  renderApp('/videos')
  expect(await screen.findByRole('link', { name: /1\.1 Энерги ба хөдөлгөөн/ })).toHaveAttribute(
    'href',
    '/videos/1.1',
  )
  expect(screen.getByRole('link', { name: /3\.2/ })).toHaveAttribute('href', '/videos/3.2')
  expect(screen.getAllByRole('link', { name: /Ирээдүйн инженер/ })[0]).toHaveAttribute(
    'href',
    '/videos/careers',
  )
})

test('a lesson shows its 15 Shorts and opens the player', async () => {
  renderApp('/videos/1.1')
  const first = await screen.findByRole('link', { name: /1\. Кинетик энерги/ })
  expect(within(screen.getByRole('main')).getAllByRole('listitem')).toHaveLength(15)
  fireEvent.click(first)
  const video = await screen.findByLabelText('Кинетик энерги')
  expect(video.tagName).toBe('VIDEO')
  expect(video).toHaveAttribute(
    'src',
    expect.stringMatching(/monphy-videos\/main\/physics\/chapter-1\/.+\/1\.1-01-.+\.mp4$/),
  )
  expect(screen.getByRole('link', { name: /Дараах/ })).toHaveAttribute('href', '/videos/1.1/1.1-02')
})

test('a career video plays from the careers folder', async () => {
  renderApp('/videos/careers/career-01')
  const video = await screen.findByLabelText('Геофизикч')
  expect(video).toHaveAttribute(
    'src',
    expect.stringMatching(/careers\/career-01-geophysicist\.mp4$/),
  )
})

test('unknown video shows a message', async () => {
  renderApp('/videos/9.9')
  expect(await screen.findByText('Видео олдсонгүй')).toBeInTheDocument()
})

test('a failed download shows an error', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response('', { status: 500 })),
  )
  renderApp('/videos')
  expect(await screen.findByRole('alert')).toHaveTextContent(/ачаалж чадсангүй/)
})
