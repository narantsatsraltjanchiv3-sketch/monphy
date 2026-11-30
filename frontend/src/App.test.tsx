import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import i18n from './i18n'
import en from './i18n/en.json'
import mn from './i18n/mn.json'
import { SPLASH_FADE_MS, SPLASH_VISIBLE_MS } from './screens/SplashScreen'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('mn')
})

afterEach(() => vi.useRealTimers())

test('splash shows the name, then disappears after about 2 seconds', () => {
  vi.useFakeTimers()
  renderAt('/welcome')
  expect(screen.getByRole('status')).toHaveTextContent('MonPhy')
  act(() => vi.advanceTimersByTime(SPLASH_VISIBLE_MS + SPLASH_FADE_MS + 10))
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

test('welcome is in Mongolian by default and switches to English', () => {
  renderAt('/welcome')
  expect(screen.getByRole('heading', { name: 'MonPhy-д тавтай морил' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'EN' }))
  expect(screen.getByRole('heading', { name: 'Welcome to MonPhy' })).toBeInTheDocument()
  expect(localStorage.getItem('monphy.lang')).toBe('en')
  expect(document.documentElement.lang).toBe('en')
})

test('home has the two section cards and a disabled AI Teacher button', () => {
  renderAt('/home')
  expect(screen.getByRole('link', { name: /Физикийн зургууд/ })).toHaveAttribute('href', '/images')
  expect(screen.getByRole('link', { name: /Физикийн томьёо/ })).toHaveAttribute('href', '/formulas')
  expect(screen.getByRole('button', { name: 'AI багш' })).toBeDisabled()
  expect(screen.getByText('Эхлээд Gemini-ээ холбоно уу')).toBeInTheDocument()
})

test('bottom nav has all five items', () => {
  renderAt('/home')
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
