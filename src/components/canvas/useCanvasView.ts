import { type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Rect } from '../../lib/canvas-layout'

export interface View {
  x: number
  y: number
  scale: number
}

export const MIN_SCALE = 0.2
export const MAX_SCALE = 2.5
const DRAG_THRESHOLD = 4
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

function measure(el: HTMLElement | null) {
  const rect = el?.getBoundingClientRect()
  return {
    width: rect?.width ?? 0,
    height: rect?.height ?? 0,
    left: rect?.left ?? 0,
    top: rect?.top ?? 0,
  }
}

/**
 * Pan and zoom for a Figma-style canvas.
 * - Drag (mouse, pen or one finger) to pan; a drag never triggers a click on what's under it.
 * - Pinch, or Ctrl/⌘ + scroll (also trackpad pinch), to zoom around the pointer.
 * - Plain scroll is left alone so the page still scrolls.
 * - Arrow keys pan, + / − zoom, 0 fits everything.
 */
export function useCanvasView(
  containerRef: RefObject<HTMLElement | null>,
  bounds: Rect,
  /** What to frame on first paint on narrow (phone) screens, where "fit all" is too small to read. */
  mobileFocus?: Rect,
) {
  const [view, setView] = useState<View>({ x: 0, y: 0, scale: 1 })
  const [animate, setAnimate] = useState(false)
  const [dragging, setDragging] = useState(false)

  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const drag = useRef<{
    id: number
    sx: number
    sy: number
    ox: number
    oy: number
    moved: boolean
  } | null>(null)
  const pinch = useRef<{ dist: number; mid: { x: number; y: number }; view: View } | null>(null)
  const suppressClick = useRef(false)
  const viewRef = useRef(view)
  useEffect(() => {
    viewRef.current = view
  }, [view])

  const zoomAt = useCallback((factor: number, cx: number, cy: number, animated = false) => {
    setAnimate(animated)
    setView((v) => {
      const scale = clamp(v.scale * factor, MIN_SCALE, MAX_SCALE)
      const k = scale / v.scale
      return { scale, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k }
    })
  }, [])

  const zoomBy = useCallback(
    (factor: number) => {
      const { width, height } = measure(containerRef.current)
      zoomAt(factor, width / 2, height / 2, true)
    },
    [containerRef, zoomAt],
  )

  const fit = useCallback(
    (animated = true, target: Rect = bounds) => {
      const { width, height } = measure(containerRef.current)
      if (!width || !height) return
      const pad = Math.min(64, width * 0.06)
      const scale = clamp(
        Math.min((width - pad * 2) / target.w, (height - pad * 2) / target.h),
        MIN_SCALE,
        1,
      )
      setAnimate(animated)
      setView({
        scale,
        x: (width - target.w * scale) / 2 - target.x * scale,
        y: (height - target.h * scale) / 2 - target.y * scale,
      })
    },
    [bounds, containerRef],
  )

  /** Centre a canvas rect if it is outside the viewport (used when tabbing to a frame). */
  const reveal = useCallback(
    (rect: Rect) => {
      const { width, height } = measure(containerRef.current)
      const v = viewRef.current
      const left = v.x + rect.x * v.scale
      const top = v.y + rect.y * v.scale
      const inView =
        left >= 0 &&
        top >= 0 &&
        left + rect.w * v.scale <= width &&
        top + rect.h * v.scale <= height
      if (inView) return
      setAnimate(true)
      setView({
        scale: v.scale,
        x: width / 2 - (rect.x + rect.w / 2) * v.scale,
        y: height / 2 - (rect.y + rect.h / 2) * v.scale,
      })
    },
    [containerRef],
  )

  // Fit everything on first paint (or just the focus rect on phones).
  useLayoutEffect(() => {
    const { width } = measure(containerRef.current)
    fit(false, mobileFocus && width > 0 && width < 640 ? mobileFocus : undefined)
  }, [containerRef, fit, mobileFocus])

  // Ctrl/⌘ + wheel (and trackpad pinch, which reports ctrlKey) zooms. Needs a non-passive listener.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const rect = el.getBoundingClientRect()
      zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - rect.left, e.clientY - rect.top)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [containerRef, zoomAt])

  const startPinch = () => {
    const [a, b] = [...pointers.current.values()]
    if (!a || !b) return
    const { left, top } = measure(containerRef.current)
    pinch.current = {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      mid: { x: (a.x + b.x) / 2 - left, y: (a.y + b.y) / 2 - top },
      view: viewRef.current,
    }
  }

  const handlers = {
    onPointerDown(e: React.PointerEvent) {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      suppressClick.current = false
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (pointers.current.size === 1) {
        const v = viewRef.current
        drag.current = {
          id: e.pointerId,
          sx: e.clientX,
          sy: e.clientY,
          ox: v.x,
          oy: v.y,
          moved: false,
        }
      } else if (pointers.current.size === 2) {
        drag.current = null
        suppressClick.current = true
        startPinch()
      }
    },
    onPointerMove(e: React.PointerEvent) {
      if (!pointers.current.has(e.pointerId)) return
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })

      if (pinch.current && pointers.current.size >= 2) {
        const [a, b] = [...pointers.current.values()]
        if (!a || !b) return
        const { left, top } = measure(containerRef.current)
        const p = pinch.current
        const scale = clamp(
          p.view.scale * (Math.hypot(a.x - b.x, a.y - b.y) / p.dist),
          MIN_SCALE,
          MAX_SCALE,
        )
        const k = scale / p.view.scale
        const mid = { x: (a.x + b.x) / 2 - left, y: (a.y + b.y) / 2 - top }
        setAnimate(false)
        setView({ scale, x: mid.x - (p.mid.x - p.view.x) * k, y: mid.y - (p.mid.y - p.view.y) * k })
        return
      }

      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      const dx = e.clientX - d.sx
      const dy = e.clientY - d.sy
      if (!d.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
        d.moved = true
        suppressClick.current = true
        setDragging(true)
        containerRef.current?.setPointerCapture?.(e.pointerId)
      }
      if (d.moved) {
        setAnimate(false)
        setView((v) => ({ ...v, x: d.ox + dx, y: d.oy + dy }))
      }
    },
    onPointerUp(e: React.PointerEvent) {
      pointers.current.delete(e.pointerId)
      if (pointers.current.size < 2) pinch.current = null
      if (drag.current?.id === e.pointerId) drag.current = null
      if (pointers.current.size === 0) setDragging(false)
    },
    onPointerCancel(e: React.PointerEvent) {
      handlers.onPointerUp(e)
    },
    onClickCapture(e: React.MouseEvent) {
      if (!suppressClick.current) return
      e.preventDefault()
      e.stopPropagation()
      suppressClick.current = false
    },
    onKeyDown(e: React.KeyboardEvent) {
      const step = 80
      const pan = (dx: number, dy: number) => {
        e.preventDefault()
        setAnimate(true)
        setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
      }
      switch (e.key) {
        case 'ArrowLeft':
          return pan(step, 0)
        case 'ArrowRight':
          return pan(-step, 0)
        case 'ArrowUp':
          return pan(0, step)
        case 'ArrowDown':
          return pan(0, -step)
        case '+':
        case '=':
          e.preventDefault()
          return zoomBy(1.2)
        case '-':
          e.preventDefault()
          return zoomBy(1 / 1.2)
        case '0':
          e.preventDefault()
          return fit()
      }
    },
  }

  return { view, animate, dragging, handlers, zoomBy, fit, reveal }
}
