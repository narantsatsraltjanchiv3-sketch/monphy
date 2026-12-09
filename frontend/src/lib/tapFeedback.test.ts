import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { installTapFeedback } from './tapFeedback'

// jsdom has no Web Animations API: a fake that finishes at once
function fakeAnimate(this: Element) {
  const a = { cancel: vi.fn(), onfinish: null as null | (() => void) }
  queueMicrotask(() => a.onfinish?.())
  return a
}

function tap(el: Element, opts: PointerEventInit = {}) {
  el.dispatchEvent(
    new PointerEvent('pointerdown', {
      bubbles: true,
      clientX: 10,
      clientY: 10,
      pointerType: 'touch',
      ...opts,
    }),
  )
}
const layers = () => document.querySelectorAll('[data-tap-layer]')

describe('tap feedback', () => {
  let stop: () => void
  beforeEach(() => {
    vi.useFakeTimers()
    Element.prototype.animate = vi.fn(fakeAnimate) as unknown as Element['animate']
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      width: 100,
      height: 40,
      right: 100,
      bottom: 40,
      x: 0,
      y: 0,
      toJSON() {},
    })
    window.matchMedia = vi
      .fn()
      .mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia
    stop = installTapFeedback()
  })
  afterEach(() => {
    stop()
    document.body.innerHTML = ''
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('presses the button and shows a circle where it was tapped, then removes it', async () => {
    document.body.innerHTML = '<button><span>Асуух</span></button>'
    const btn = document.querySelector('button')!
    tap(btn.querySelector('span')!) // tapping the text inside still counts
    expect(layers()).toHaveLength(1)
    expect(Element.prototype.animate).toHaveBeenCalled()
    document.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }))
    await vi.runAllTimersAsync()
    expect(layers()).toHaveLength(0)
  })

  it('works on links and role=tab, not on plain text or text inputs', () => {
    document.body.innerHTML = '<a href="/home">Home</a><div role="tab">A</div><p>text</p><input />'
    tap(document.querySelector('a')!)
    tap(document.querySelector('[role=tab]')!)
    tap(document.querySelector('p')!)
    tap(document.querySelector('input')!)
    expect(layers()).toHaveLength(2)
  })

  it('skips disabled buttons, data-no-tap, right clicks and reduced motion', () => {
    document.body.innerHTML =
      '<button disabled>x</button><div data-no-tap><button id="b">y</button></div><button id="c">z</button>'
    tap(document.querySelector('button[disabled]')!)
    tap(document.querySelector('#b')!)
    tap(document.querySelector('#c')!, { pointerType: 'mouse', button: 2 })
    expect(layers()).toHaveLength(0)
    window.matchMedia = vi
      .fn()
      .mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia
    tap(document.querySelector('#c')!)
    expect(layers()).toHaveLength(0)
  })

  it('lets go at once when the finger starts scrolling (pointercancel)', async () => {
    document.body.innerHTML = '<button>x</button>'
    tap(document.querySelector('button')!)
    document.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true }))
    await vi.runAllTimersAsync()
    expect(layers()).toHaveLength(0)
  })
})
