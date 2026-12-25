import { screen } from '@testing-library/react'
import i18n from '../i18n'
import { renderApp, signInStored, testUser } from '../test/helpers'
import { CONTACT_EMAIL } from './contact'

const EMAIL = 'monphy.physics@gmail.com'
const letter = (link: HTMLElement) => new URL(link.getAttribute('href')!)

beforeEach(async () => {
  localStorage.clear()
  await i18n.changeLanguage('mn')
})

test('plans: the email button starts a letter with the student ID', () => {
  signInStored()
  renderApp('/plans')
  const url = letter(screen.getByRole('link', { name: 'Имэйл бичих' }))
  expect(url.protocol + url.pathname).toBe(`mailto:${EMAIL}`)
  expect(url.searchParams.get('body')).toContain(`Миний ID: ${testUser.id}`)
  expect(screen.getByText(CONTACT_EMAIL)).toBeInTheDocument()
})

test('settings: report a problem', () => {
  signInStored()
  renderApp('/settings')
  const url = letter(screen.getByRole('link', { name: /Асуудал мэдэгдэх/ }))
  expect(url.pathname).toBe(EMAIL)
  expect(url.searchParams.get('subject')).toBe('MonPhy: асуудал мэдэгдэх')
})

test('privacy page shows the address without sign-in', async () => {
  renderApp('/privacy')
  expect(await screen.findByRole('link', { name: EMAIL })).toHaveAttribute(
    'href',
    `mailto:${EMAIL}`,
  )
})
