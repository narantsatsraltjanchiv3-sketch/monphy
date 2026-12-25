import { afterEach, expect, test, vi } from 'vitest'
import { startAutoUpdate } from './autoUpdate'

function fakeServiceWorker(controller: object | null) {
  const sw = Object.assign(new EventTarget(), { controller })
  vi.stubGlobal('navigator', { serviceWorker: sw })
  return () => sw.dispatchEvent(new Event('controllerchange'))
}

afterEach(() => vi.unstubAllGlobals())

test('loads the new version once when nothing was touched', () => {
  const newVersion = fakeServiceWorker({})
  const reload = vi.fn()
  startAutoUpdate(reload)
  newVersion()
  newVersion()
  expect(reload).toHaveBeenCalledOnce()
})

test.each(['pointerdown', 'keydown', 'blur'])('never reloads after %s', (event) => {
  const newVersion = fakeServiceWorker({})
  const reload = vi.fn()
  startAutoUpdate(reload)
  window.dispatchEvent(new Event(event))
  newVersion()
  expect(reload).not.toHaveBeenCalled()
})

test('does nothing on the first visit or without service workers', () => {
  const firstInstall = fakeServiceWorker(null)
  const reload = vi.fn()
  startAutoUpdate(reload)
  firstInstall()
  vi.stubGlobal('navigator', {})
  startAutoUpdate(reload)
  expect(reload).not.toHaveBeenCalled()
})
