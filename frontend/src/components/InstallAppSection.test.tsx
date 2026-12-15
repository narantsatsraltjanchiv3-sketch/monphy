import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import '../i18n'
import { InstallAppSection } from './InstallAppSection'

afterEach(() => vi.unstubAllGlobals())

test('with no install prompt yet, shows the install note in the box', () => {
  render(<InstallAppSection />)
  expect(screen.getByRole('heading', { name: 'Апп суулгах' })).toBeInTheDocument()
  expect(screen.getByText(/анимэйшн, AI багш интернэттэй үед ажиллана/)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Апп татах' })).not.toBeInTheDocument()
})

test('when the browser offers install, the button opens its dialog and then shows installed', async () => {
  render(<InstallAppSection />)
  const prompt = vi.fn(async () => {})
  const e = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
    prompt,
    userChoice: Promise.resolve({ outcome: 'accepted' as const }),
  })
  act(() => {
    window.dispatchEvent(e)
  })
  expect(e.defaultPrevented).toBe(true)
  fireEvent.click(screen.getByRole('button', { name: 'Апп татах' }))
  expect(await screen.findByText(/MonPhy энэ төхөөрөмжид суусан байна/)).toBeInTheDocument()
  expect(prompt).toHaveBeenCalledOnce()
})

test('on iPhone, explains Share → Add to Home Screen', () => {
  vi.stubGlobal('navigator', {
    ...navigator,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',
  })
  render(<InstallAppSection />)
  expect(screen.getByText(/Add to Home Screen/)).toBeInTheDocument()
})
