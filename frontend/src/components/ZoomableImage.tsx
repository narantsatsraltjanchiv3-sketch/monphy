import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent,
  type WheelEvent,
} from 'react'

const MIN = 1
const MAX = 5
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

type View = { scale: number; x: number; y: number }
const RESET: View = { scale: 1, x: 0, y: 0 }

export type ZoomHandle = { zoomIn: () => void; zoomOut: () => void; reset: () => void }

type Props = {
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
  onScaleChange?: (s: number) => void
}

/** Image with pinch-zoom, drag-to-pan, double-tap and mouse-wheel zoom. */
export const ZoomableImage = forwardRef<ZoomHandle, Props>(function ZoomableImage(
  { src, srcSet, alt, width, height, onScaleChange },
  ref,
) {
  const [view, setView] = useState<View>(RESET)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; scale: number } | null>(null)
  const lastTap = useRef(0)

  const update = useCallback(
    (fn: (v: View) => View) =>
      setView((v) => {
        const next = fn(v)
        const scale = clamp(next.scale, MIN, MAX)
        return scale === 1 ? RESET : { ...next, scale }
      }),
    [],
  )

  // Tell the parent when the zoom level changes (outside the state updater)
  const scaleCb = useRef(onScaleChange)
  useEffect(() => {
    scaleCb.current = onScaleChange
  })
  useEffect(() => {
    scaleCb.current?.(view.scale)
  }, [view.scale])

  useImperativeHandle(
    ref,
    () => ({
      zoomIn: () => update((v) => ({ ...v, scale: v.scale * 1.5 })),
      zoomOut: () => update((v) => ({ ...v, scale: v.scale / 1.5 })),
      reset: () => update(() => RESET),
    }),
    [update],
  )

  const distance = () => {
    const [a, b] = [...pointers.current.values()]
    return Math.hypot(a.x - b.x, a.y - b.y)
  }

  const onPointerDown = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) pinch.current = { dist: distance(), scale: view.scale }
  }

  const onPointerMove = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2 && pinch.current) {
      const start = pinch.current
      update((v) => ({ ...v, scale: (start.scale * distance()) / start.dist }))
    } else if (pointers.current.size === 1 && view.scale > 1) {
      const dx = e.clientX - prev.x
      const dy = e.clientY - prev.y
      update((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
    }
  }

  const onPointerUp = (e: PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    // double tap / double click toggles zoom
    if (e.type === 'pointerup' && pointers.current.size === 0) {
      const now = Date.now()
      if (now - lastTap.current < 300) {
        update((v) => (v.scale > 1 ? RESET : { ...v, scale: 2.5 }))
        lastTap.current = 0
      } else lastTap.current = now
    }
  }

  const onWheel = (e: WheelEvent) => {
    update((v) => ({ ...v, scale: v.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15) }))
  }

  return (
    <div
      className="flex h-full w-full touch-none items-center justify-center overflow-hidden select-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
      data-testid="zoom-area"
      data-scale={view.scale}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="100vw"
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        className="max-h-full max-w-full object-contain transition-transform duration-75 will-change-transform"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      />
    </div>
  )
})
