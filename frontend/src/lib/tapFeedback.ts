/**
 * Tap feedback for every button and link, on web and in the installed app:
 * - press: the button shrinks a little while it is held, then springs back
 * - tap indicator: a soft circle spreads from where the finger (or mouse) touched, clipped to the button's shape
 *
 * One listener on the document, so every button gets it without changing its markup. The circle is drawn in
 * its own layer on top of the page (pointer-events: none), so it never changes a button's layout or clips
 * its content. Opt out with data-no-tap on an element or a parent. Reduced motion: no circle, no shrink.
 */
import { prefersReducedMotion } from './motion'

const TARGET =
  'button, a[href], [role="button"], [role="tab"], [role="switch"], [role="menuitem"], [role="option"], summary'
const SKIP = ':disabled, [aria-disabled="true"], [data-no-tap] *, [data-no-tap]'

const PRESS_MS = 100
const RELEASE_MS = 180
const GROW_MS = 420
const FADE_MS = 260
/** The circle stays at least this long, so a quick tap is still visible. */
const MIN_VISIBLE_MS = 160

function canAnimate(el: Element): boolean {
  return typeof (el as HTMLElement).animate === 'function'
}

function press(el: HTMLElement) {
  if (!canAnimate(el)) return () => {}
  // big cards shrink less, so they don't look like they jump
  const scale = el.getBoundingClientRect().width > 320 ? 0.985 : 0.96
  const down = el.animate([{ transform: 'scale(1)' }, { transform: `scale(${scale})` }], {
    duration: PRESS_MS,
    easing: 'ease-out',
    fill: 'forwards',
  })
  return () => {
    const up = el.animate([{ transform: `scale(${scale})` }, { transform: 'scale(1)' }], {
      duration: RELEASE_MS,
      easing: 'cubic-bezier(.2,.8,.3,1.2)',
    })
    down.cancel()
    up.onfinish = () => up.cancel()
  }
}

function ripple(el: HTMLElement, e: PointerEvent) {
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height) return () => {}
  const cs = getComputedStyle(el)
  const layer = document.createElement('span')
  layer.setAttribute('aria-hidden', 'true')
  layer.dataset.tapLayer = ''
  Object.assign(layer.style, {
    position: 'fixed',
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    borderRadius: cs.borderRadius,
    overflow: 'hidden',
    pointerEvents: 'none',
    zIndex: '2147483647',
  })
  const x = e.clientX - r.left
  const y = e.clientY - r.top
  const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y))
  const dot = document.createElement('span')
  Object.assign(dot.style, {
    position: 'absolute',
    left: `${x - radius}px`,
    top: `${y - radius}px`,
    width: `${radius * 2}px`,
    height: `${radius * 2}px`,
    borderRadius: '50%',
    background: cs.color || 'currentColor', // white on red buttons, dark on light ones
    opacity: '0.2',
  })
  layer.appendChild(dot)
  document.body.appendChild(layer)
  if (canAnimate(dot))
    dot.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], {
      duration: GROW_MS,
      easing: 'cubic-bezier(.2,.6,.3,1)',
      fill: 'forwards',
    })
  const born = performance.now()
  return () => {
    const fade = () => {
      if (!canAnimate(layer)) return layer.remove()
      const a = layer.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FADE_MS,
        easing: 'ease-out',
        fill: 'forwards',
      })
      a.onfinish = () => layer.remove()
    }
    const wait = MIN_VISIBLE_MS - (performance.now() - born)
    if (wait > 0) setTimeout(fade, wait)
    else fade()
  }
}

/** Starts tap feedback for the whole page. Returns a function that stops it (used by tests). */
export function installTapFeedback(doc: Document = document): () => void {
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const el = (e.target as Element | null)?.closest?.(TARGET)
    if (!(el instanceof HTMLElement) || el.matches(SKIP)) return
    if (prefersReducedMotion()) return
    const endPress = press(el)
    const endRipple = ripple(el, e)
    const end = () => {
      endPress()
      endRipple()
      doc.removeEventListener('pointerup', end, true)
      doc.removeEventListener('pointercancel', end, true)
    }
    doc.addEventListener('pointerup', end, true)
    doc.addEventListener('pointercancel', end, true) // finger started scrolling: let go at once
  }
  // iOS Safari only shows :active styles when a touch listener exists
  const noop = () => {}
  doc.addEventListener('pointerdown', onDown, { capture: true, passive: true })
  doc.addEventListener('touchstart', noop, { passive: true })
  return () => {
    doc.removeEventListener('pointerdown', onDown, { capture: true })
    doc.removeEventListener('touchstart', noop)
  }
}
