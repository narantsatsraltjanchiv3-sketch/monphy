import { fireEvent, render, screen } from '@testing-library/react'
import i18n from '../i18n'
import { CrashBoundary } from './CrashBoundary'

const Broken = (): never => {
  throw new Error('boom')
}

beforeEach(async () => {
  await i18n.changeLanguage('mn')
  vi.spyOn(console, 'error').mockImplementation(() => {}) // React reports the error too
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

test('a working app is shown as it is', () => {
  render(<CrashBoundary>ok</CrashBoundary>)
  expect(screen.getByText('ok')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('a broken screen: message, reload, home and an email with the error', () => {
  const reload = vi.fn()
  const assign = vi.fn()
  vi.stubGlobal('location', { pathname: '/tools/calculator', reload, assign })
  render(
    <CrashBoundary>
      <Broken />
    </CrashBoundary>,
  )
  expect(screen.getByRole('heading', { name: 'Уучлаарай, алдаа гарлаа' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Дахин ачаалах' }))
  expect(reload).toHaveBeenCalledOnce()
  fireEvent.click(screen.getByRole('button', { name: 'Нүүр хуудас' }))
  expect(assign).toHaveBeenCalledWith('/')
  const mail = new URL(screen.getByRole('link').getAttribute('href')!)
  expect(mail.pathname).toBe('monphy.physics@gmail.com')
  expect(mail.searchParams.get('body')).toContain('Error: boom\n/tools/calculator')
})

test('in English too', async () => {
  await i18n.changeLanguage('en')
  render(
    <CrashBoundary>
      <Broken />
    </CrashBoundary>,
  )
  expect(screen.getByRole('heading', { name: 'Sorry, something went wrong' })).toBeInTheDocument()
})
