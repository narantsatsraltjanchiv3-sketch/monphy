import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import i18n from '../../i18n'
import { renderApp, signInStored } from '../../test/helpers'
import videosManifest from '../../../public/videos/manifest.json'

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('mn')
  signInStored()
})

test('images home shows 7 grade cards', async () => {
  renderApp('/images')
  for (const g of [6, 7, 8, 9, 10, 11, 12]) {
    expect(await screen.findByRole('link', { name: new RegExp(`${g}-р анги`) })).toHaveAttribute(
      'href',
      `/images/${g}`,
    )
  }
})

test('grade → topic → gallery → full-screen viewer', async () => {
  renderApp('/images/7')
  expect(await screen.findByRole('heading', { name: '7-р анги' })).toBeInTheDocument()
  fireEvent.click(await screen.findByRole('link', { name: /Дуу авиа/ }))

  expect(await screen.findByRole('heading', { name: 'Дуу авиа' })).toBeInTheDocument()
  fireEvent.click(await screen.findByRole('link', { name: '3.1 Дуу авиа үүсэх' }))

  const dialog = await screen.findByRole('dialog')
  expect(within(dialog).getByRole('heading', { name: '3.1 Дуу авиа үүсэх' })).toBeInTheDocument()
  expect(within(dialog).getByText(/хэлбэлзлээс үүснэ/)).toBeInTheDocument()
  expect(within(dialog).getByText('1 / 5')).toBeInTheDocument()
  expect(within(dialog).getByRole('img', { name: '3.1 Дуу авиа үүсэх' })).toHaveAttribute(
    'src',
    '/images/7-sound-01.webp',
  )
  expect(within(dialog).getByRole('button', { name: 'Татаж авах' })).toBeEnabled()
  expect(within(dialog).getByRole('button', { name: /AI багшаас асуух/ })).toBeEnabled()
})

test('viewer: next/previous, Escape closes', async () => {
  renderApp('/images/7/magnetism/7-magnetism-01')
  const dialog = await screen.findByRole('dialog')
  expect(within(dialog).getByRole('button', { name: 'Өмнөх зураг' })).toBeDisabled()
  fireEvent.click(within(dialog).getByRole('button', { name: 'Дараах зураг' }))
  expect(
    await within(dialog).findByRole('heading', { name: '2.2 Гүйдлийн соронзон шинж' }),
  ).toBeInTheDocument()
  fireEvent.keyDown(window, { key: 'ArrowLeft' })
  expect(
    await within(dialog).findByRole('heading', { name: '2.1 Соронзны шинж чанар' }),
  ).toBeInTheDocument()
  fireEvent.keyDown(window, { key: 'Escape' })
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  expect(screen.getByRole('heading', { name: 'Соронзон' })).toBeInTheDocument()
})

test('viewer: zoom buttons change the zoom level', async () => {
  renderApp('/images/7/magnetism/7-magnetism-01')
  const dialog = await screen.findByRole('dialog')
  const area = within(dialog).getByTestId('zoom-area')
  expect(area).toHaveAttribute('data-scale', '1')
  fireEvent.click(within(dialog).getByRole('button', { name: 'Томруулах' }))
  expect(area).toHaveAttribute('data-scale', '1.5')
  fireEvent.click(within(dialog).getByRole('button', { name: 'Жижигрүүлэх' }))
  expect(area).toHaveAttribute('data-scale', '1')
})

test('topic filter chips switch topics; "all" shows every topic of the grade', async () => {
  renderApp('/images/9/fields')
  const filter = await screen.findByRole('navigation', { name: 'Сэдвээр шүүх' })
  expect(within(filter).getByRole('link', { name: 'Соронзон ба цахилгаан орон' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  fireEvent.click(within(filter).getByRole('link', { name: 'Бүгд' }))
  expect(await screen.findByRole('heading', { name: 'Бүх зураг' })).toBeInTheDocument()
  expect(await screen.findByRole('link', { name: '3.1 Цахилгаан хүчдэл' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '2.1 Соронзон орон' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '4.4 Линз' })).toBeInTheDocument()
})

test('search across all grades, in English too', async () => {
  renderApp('/images')
  fireEvent.change(await screen.findByLabelText('Зураг хайх'), { target: { value: 'призм' } })
  expect(await screen.findByRole('link', { name: 'Гэрлийн дисперс' })).toHaveAttribute(
    'href',
    '/images/12/wave-optics/12-wave-optics-02',
  )

  await i18n.changeLanguage('en')
  fireEvent.change(screen.getByLabelText('Search images'), { target: { value: 'zzzz' } })
  expect(await screen.findByText('Nothing found. Try another word.')).toBeInTheDocument()
})

test('invalid grade or topic goes back safely', async () => {
  renderApp('/images/99')
  expect(await screen.findByRole('heading', { name: 'Ерөнхий боловсрол' })).toBeInTheDocument()
})

test('grade 6 shows animations from the manifest and plays one with captions', async () => {
  const { resetAnimationCache } = await import('../../content/animations')
  resetAnimationCache()
  const manifest = {
    lessons: [
      {
        id: '1.1',
        title: { mn: 'Энерги ба хөдөлгөөн', en: 'Energy and motion' },
        shorts: [
          {
            id: '1.1-01',
            title: { mn: 'Дүүжин', en: 'Pendulum' },
            video: '1.1/1.1-01.mp4',
            poster: '1.1/1.1-01.jpg',
            vtt: '1.1/1.1-01.mn.vtt',
            duration: 15.5,
          },
          { id: '1.1-02', title: { mn: 'Савлуур', en: 'Swing' }, video: '1.1/1.1-02.mp4' },
        ],
      },
    ],
  }
  const fetchMock = vi.fn(
    async () =>
      new Response(JSON.stringify(manifest), { headers: { 'content-type': 'application/json' } }),
  )
  vi.stubGlobal('fetch', fetchMock)
  try {
    renderApp('/images/6')
    expect(await screen.findByRole('heading', { name: 'Animation' })).toBeInTheDocument()
    fireEvent.click(await screen.findByRole('link', { name: /1\.1 Энерги ба хөдөлгөөн/ }))
    expect(fetchMock).toHaveBeenCalledWith('/videos/manifest.json', expect.anything())

    fireEvent.click(await screen.findByRole('link', { name: /Дүүжин/ }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('1 / 2')).toBeInTheDocument()
    const video = dialog.querySelector('video')!
    expect(video).toHaveAttribute('src', '/videos/1.1/1.1-01.mp4')
    expect(video.querySelector('track')).toHaveAttribute('src', '/videos/1.1/1.1-01.mn.vtt')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Дараах animation' }))
    expect(await within(await screen.findByRole('dialog')).findByText('2 / 2')).toBeInTheDocument()
  } finally {
    vi.unstubAllGlobals()
    resetAnimationCache()
  }
})

test('home: "Ирээдүйн инженер" card opens the 65 career videos from the real manifest', async () => {
  const { resetAnimationCache } = await import('../../content/animations')
  resetAnimationCache()
  const real = JSON.stringify(videosManifest)
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(real, { headers: { 'content-type': 'application/json' } })),
  )
  try {
    renderApp('/home')
    fireEvent.click(await screen.findByRole('link', { name: /Ирээдүйн инженер/ }))
    expect(await screen.findByRole('heading', { name: 'Ирээдүйн инженер' })).toBeInTheDocument()
    expect(await screen.findByRole('link', { name: /Геофизикч/ })).toBeInTheDocument()
    expect(
      screen.getAllByRole('link', {
        name: /инженер|технологич|Геофизикч|[Гг]еологич|[Аа]рхитектор/,
      }).length,
    ).toBeGreaterThanOrEqual(45)
    fireEvent.click(screen.getByRole('link', { name: /Робот техникийн инженер/ }))
    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText('15 / 65')).toBeInTheDocument()
    const video = dialog.querySelector('video')!
    expect(video.getAttribute('src')).toMatch(/^https:\/\/.+career-15-.+\.mp4$/)
    expect(video).not.toHaveAttribute('crossorigin') // captions are on our own server
    expect(video.querySelector('track')?.getAttribute('src')).toMatch(
      /^\/videos\/careers\/career-15-.+\.mn\.vtt$/,
    )
  } finally {
    vi.unstubAllGlobals()
    resetAnimationCache()
  }
})

test('offline: animations say they need internet and the player shows no video', async () => {
  const { resetAnimationCache } = await import('../../content/animations')
  resetAnimationCache()
  const real = JSON.stringify(videosManifest)
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(real, { headers: { 'content-type': 'application/json' } })),
  )
  const offline = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
  const needsNet = 'Анимэйшн үзэхэд интернэт хэрэгтэй. Интернэтэд холбогдоод дахин оролдоно уу.'
  try {
    renderApp('/careers')
    expect(await screen.findByText(needsNet)).toBeInTheDocument()
    fireEvent.click(await screen.findByRole('link', { name: /Геофизикч/ }))
    const dialog = await screen.findByRole('dialog')
    expect(dialog.querySelector('video')).toBeNull()
    expect(within(dialog).getByRole('alert')).toHaveTextContent(needsNet)

    // back online → the video plays
    offline.mockReturnValue(true)
    fireEvent(window, new Event('online'))
    await waitFor(() => expect(dialog.querySelector('video')).not.toBeNull())
  } finally {
    offline.mockRestore()
    vi.unstubAllGlobals()
    resetAnimationCache()
  }
})
