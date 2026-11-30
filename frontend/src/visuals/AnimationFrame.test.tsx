import { act, fireEvent, render, screen } from '@testing-library/react'
import i18n from '../i18n'
import { AnimationFrame } from './AnimationFrame'

beforeEach(async () => {
  await i18n.changeLanguage('mn')
})

const ready = {
  source: 'monphy-anim',
  type: 'ready',
  controls: true,
  params: [
    { name: 'v0', label: 'Анхны хурд', min: 5, max: 30, step: 1, value: 18, unit: 'm/s' },
    { name: 'bad', label: 'x', min: 10, max: 1 }, // invalid range → ignored
  ],
}

function setup() {
  render(<AnimationFrame doc="<!doctype html><p>anim</p>" title="Физикийн хөдөлгөөнт дүрс" />)
  const iframe = screen.getByTitle('Физикийн хөдөлгөөнт дүрс') as HTMLIFrameElement
  const post = vi.spyOn(iframe.contentWindow!, 'postMessage')
  const fromFrame = (data: unknown) =>
    act(() =>
      window.dispatchEvent(new MessageEvent('message', { data, source: iframe.contentWindow })),
    )
  return { iframe, post, fromFrame }
}

test('iframe is locked down: scripts only, no same-origin, no popups/forms/navigation', () => {
  const { iframe } = setup()
  expect(iframe.getAttribute('sandbox')).toBe('allow-scripts')
  expect(iframe.getAttribute('sandbox')).not.toMatch(
    /allow-same-origin|allow-popups|allow-forms|allow-top-navigation|allow-modals/,
  )
  expect(iframe.getAttribute('referrerpolicy')).toBe('no-referrer')
  expect(iframe.getAttribute('allow')).toBe('')
  expect(iframe.getAttribute('src')).toBeNull()
  expect(iframe.getAttribute('srcdoc')).toContain('anim')
})

test('controls appear only after the animation reports ready, with valid sliders only', () => {
  const { fromFrame } = setup()
  expect(screen.getByRole('button', { name: 'Түр зогсоох' })).toBeDisabled()
  fromFrame(ready)
  expect(screen.getByRole('button', { name: 'Түр зогсоох' })).toBeEnabled()
  expect(screen.getByLabelText(/Анхны хурд/)).toHaveValue('18')
  expect(screen.getByText(/18 м\/с/)).toBeInTheDocument() // unit shown the Mongolian way
  expect(screen.queryByLabelText('x')).not.toBeInTheDocument()
})

test('messages from any other window are ignored', () => {
  setup()
  act(() => window.dispatchEvent(new MessageEvent('message', { data: ready, source: window })))
  expect(screen.getByRole('button', { name: 'Түр зогсоох' })).toBeDisabled()
})

test('Play/Pause, Reset and sliders talk to the iframe only through postMessage', () => {
  const { post, fromFrame } = setup()
  fromFrame(ready)
  fireEvent.click(screen.getByRole('button', { name: 'Түр зогсоох' }))
  expect(post).toHaveBeenLastCalledWith({ source: 'monphy-host', cmd: 'pause' }, '*')
  expect(screen.getByRole('button', { name: 'Тоглуулах' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Эхнээс нь' }))
  expect(post).toHaveBeenCalledWith({ source: 'monphy-host', cmd: 'reset' }, '*')
  fireEvent.change(screen.getByLabelText(/Анхны хурд/), { target: { value: '25' } })
  expect(post).toHaveBeenLastCalledWith(
    { source: 'monphy-host', cmd: 'set', name: 'v0', value: 25 },
    '*',
  )
})

test('animation without the contract: buttons stay off and a note explains', () => {
  const { fromFrame } = setup()
  fromFrame({ source: 'monphy-anim', type: 'ready', controls: false, params: [] })
  expect(screen.getByText('Энэ хөдөлгөөнт дүрсэнд удирдлага байхгүй.')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Эхнээс нь' })).toBeDisabled()
})
