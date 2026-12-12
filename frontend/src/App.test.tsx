import { act, fireEvent, screen } from '@testing-library/react'
import i18n from './i18n'
import en from './i18n/en.json'
import mn from './i18n/mn.json'
import { SPLASH_FADE_MS, SPLASH_VISIBLE_MS } from './screens/SplashScreen'
import { renderApp, signInStored } from './test/helpers'

beforeEach(async () => {
  localStorage.clear()
  delete window.google
  await i18n.changeLanguage('mn')
})

afterEach(() => vi.useRealTimers())

test('splash shows the name, then disappears after about 2 seconds', () => {
  vi.useFakeTimers()
  renderApp('/welcome')
  expect(screen.getByRole('status', { name: 'Ачаалж байна…' })).toHaveTextContent('MonPhy')
  act(() => vi.advanceTimersByTime(SPLASH_VISIBLE_MS + SPLASH_FADE_MS + 10))
  expect(screen.queryByRole('status', { name: 'Ачаалж байна…' })).not.toBeInTheDocument()
})

test('welcome is in Mongolian by default and switches to English', () => {
  renderApp('/welcome')
  expect(screen.getByRole('heading', { name: 'MonPhy-д тавтай морил' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'EN' }))
  expect(screen.getByRole('heading', { name: 'Welcome to MonPhy' })).toBeInTheDocument()
  expect(localStorage.getItem('monphy.lang')).toBe('en')
  expect(document.documentElement.lang).toBe('en')
})

test('home has the two section cards and a disabled AI Teacher button', async () => {
  signInStored()
  renderApp('/home')
  expect(screen.getByRole('link', { name: /Зураг ба animation/ })).toHaveAttribute(
    'href',
    '/images',
  )
  expect(screen.getByRole('link', { name: /Физикийн томьёо/ })).toHaveAttribute('href', '/formulas')
  expect(screen.getByRole('button', { name: 'AI багш' })).toBeDisabled()
  expect(await screen.findByRole('link', { name: 'Эхлээд Gemini-ээ холбоно уу' })).toHaveAttribute(
    'href',
    '/connect-gemini',
  )
})

test('bottom nav has all five items', () => {
  signInStored()
  renderApp('/home')
  const nav = screen.getByRole('navigation')
  for (const name of ['Нүүр', 'Зураг', 'Томьёо', 'Багш', 'Тохиргоо']) {
    expect(nav).toHaveTextContent(name)
  }
})

test('mn.json and en.json have exactly the same keys', () => {
  const keys = (o: object, p = ''): string[] =>
    Object.entries(o).flatMap(([k, v]) =>
      typeof v === 'object' && v ? keys(v as object, `${p}${k}.`) : [`${p}${k}`],
    )
  expect(keys(mn).sort()).toEqual(keys(en).sort())
})
