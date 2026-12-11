import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/*
 * Full-screen PDF viewer for research boards. Opens fitted to the screen, then zooms with
 * the buttons, keyboard (+ / − / 0), ctrl/⌘ + scroll or a trackpad pinch, and pans by
 * dragging. Multi-page PDFs page with the arrows, ← / → or Page Up / Down.
 * pdf.js is self-hosted in /public/vendor/pdfjs and loaded only when a board opens.
 */

const PDFJS = '/vendor/pdfjs/pdf.min.mjs'
const MIN_ZOOM = 1
const MAX_ZOOM = 12
const MAX_CANVAS_PIXELS = 40_000_000

interface PdfPage {
  getViewport(opts: { scale: number }): { width: number; height: number }
  render(opts: { canvas: HTMLCanvasElement; viewport: unknown }): {
    promise: Promise<void>
    cancel(): void
  }
}
interface PdfDoc {
  numPages: number
  getPage(n: number): Promise<PdfPage>
}
interface PdfJs {
  GlobalWorkerOptions: { workerSrc: string }
  getDocument(opts: { url: string; standardFontDataUrl: string }): {
    promise: Promise<PdfDoc>
    onProgress?: (p: { loaded: number; total: number }) => void
    destroy(): Promise<void>
  }
}

let pdfjsPromise: Promise<PdfJs> | null = null

/*
 * Load pdf.js from /public through a module <script>, not import(): in development Vite rewrites
 * dynamic imports and refuses to serve files from /public as modules, which broke the viewer.
 */
function loadPdfJs(): Promise<PdfJs> {
  pdfjsPromise ??= new Promise<PdfJs>((resolve, reject) => {
    const w = window as unknown as { __pdfjs?: PdfJs }
    const done = () => {
      const mod = w.__pdfjs
      if (!mod) return reject(new Error('pdf.js did not load'))
      mod.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.mjs'
      resolve(mod)
    }
    if (w.__pdfjs) return done()
    const timer = window.setTimeout(() => reject(new Error('pdf.js timed out')), 20000)
    window.addEventListener(
      'pdfjs-ready',
      () => {
        window.clearTimeout(timer)
        done()
      },
      { once: true },
    )
    const script = document.createElement('script')
    script.type = 'module'
    script.textContent = `import * as m from '${PDFJS}'; window.__pdfjs = m; window.dispatchEvent(new Event('pdfjs-ready'));`
    document.head.appendChild(script)
  }).catch((err: unknown) => {
    pdfjsPromise = null
    throw err
  })
  return pdfjsPromise
}

export function PdfViewer({
  src,
  title,
  onClose,
}: {
  src: string
  title: string
  onClose: () => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [doc, setDoc] = useState<PdfDoc | null>(null)
  const [pageNum, setPageNum] = useState(1)
  const [page, setPage] = useState<PdfPage | null>(null)
  const [base, setBase] = useState<{ w: number; h: number } | null>(null)
  const [fit, setFit] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(false)
  const [rendering, setRendering] = useState(false)
  const [painted, setPainted] = useState(false)

  // Load the document.
  useEffect(() => {
    let loading: { destroy(): Promise<void> } | null = null
    let cancelled = false
    loadPdfJs()
      .then((pdfjs) => {
        const task = pdfjs.getDocument({
          url: src,
          standardFontDataUrl: '/vendor/pdfjs/standard_fonts/',
        })
        loading = task
        task.onProgress = ({ loaded, total }) =>
          total && setProgress(Math.round((loaded / total) * 100))
        return task.promise
      })
      .then((d) => {
        if (cancelled) return
        setPageNum(1)
        setDoc(d)
      })
      .catch(() => !cancelled && setError(true))
    return () => {
      cancelled = true
      setDoc(null)
      // Free the worker and memory; never let cleanup errors reach the page.
      loading?.destroy().catch(() => {})
    }
  }, [src])

  // Load the current page; each page opens fitted and scrolled to the top.
  useEffect(() => {
    if (!doc) return
    let cancelled = false
    doc
      .getPage(pageNum)
      .then((p) => {
        if (cancelled) return
        const vp = p.getViewport({ scale: 1 })
        setZoom(1)
        setBase({ w: vp.width, h: vp.height })
        setPage(p)
        scroller.current?.scrollTo({ left: 0, top: 0 })
      })
      .catch(() => !cancelled && setError(true))
    return () => {
      cancelled = true
    }
  }, [doc, pageNum])

  const numPages = doc?.numPages ?? 1
  const goTo = useCallback(
    (n: number) => setPageNum(Math.min(numPages, Math.max(1, n))),
    [numPages],
  )

  // Fit-to-screen scale, recomputed when the window resizes.
  useEffect(() => {
    const el = scroller.current
    if (!el || !base) return
    const measure = () =>
      setFit(Math.min((el.clientWidth - 32) / base.w, (el.clientHeight - 32) / base.h))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [base])

  // Render at the current zoom (debounced so rapid zooming stays smooth).
  useEffect(() => {
    if (!page || !fit || !canvasRef.current) return
    const canvas = canvasRef.current
    let task: { cancel(): void } | null = null
    const t = window.setTimeout(() => {
      const css = fit * zoom
      const dpr = window.devicePixelRatio || 1
      let scale = css * dpr
      const vp1 = page.getViewport({ scale: 1 })
      const pixels = vp1.width * vp1.height * scale * scale
      if (pixels > MAX_CANVAS_PIXELS) scale *= Math.sqrt(MAX_CANVAS_PIXELS / pixels)
      const viewport = page.getViewport({ scale })
      const off = document.createElement('canvas')
      off.width = Math.floor(viewport.width)
      off.height = Math.floor(viewport.height)
      setRendering(true)
      const job = page.render({ canvas: off, viewport })
      task = job
      job.promise
        .then(() => {
          canvas.width = off.width
          canvas.height = off.height
          canvas.getContext('2d')?.drawImage(off, 0, 0)
          setPainted(true)
          setRendering(false)
        })
        .catch(() => setRendering(false))
    }, 120)
    return () => {
      window.clearTimeout(t)
      task?.cancel()
    }
  }, [page, fit, zoom])

  // Zoom around a point (defaults to the centre of the view).
  const zoomTo = useCallback(
    (next: number, at?: { x: number; y: number }) => {
      const el = scroller.current
      const z = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next))
      if (!el || z === zoom) return
      const rect = el.getBoundingClientRect()
      const px = at ? at.x - rect.left : el.clientWidth / 2
      const py = at ? at.y - rect.top : el.clientHeight / 2
      const ratio = z / zoom
      const sx = (el.scrollLeft + px) * ratio - px
      const sy = (el.scrollTop + py) * ratio - py
      setZoom(z)
      requestAnimationFrame(() => el.scrollTo({ left: sx, top: sy }))
    },
    [zoom],
  )

  // Open as a modal, lock page scroll, and return focus to the trigger on close.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    closeRef.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      prev?.focus()
    }
  }, [])

  // Keyboard: + / − / 0 to zoom; ← / → / Page Up / Page Down / Home / End to change page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '+' || e.key === '=') zoomTo(zoom * 1.4)
      else if (e.key === '-' || e.key === '_') zoomTo(zoom / 1.4)
      else if (e.key === '0') zoomTo(1)
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(pageNum + 1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(pageNum - 1)
      else if (e.key === 'Home') goTo(1)
      else if (e.key === 'End') goTo(numPages)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom, zoomTo, goTo, pageNum, numPages])

  // Ctrl/⌘ + wheel and trackpad pinch zoom at the pointer.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      zoomTo(zoom * Math.exp(-e.deltaY * 0.01), { x: e.clientX, y: e.clientY })
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [zoom, zoomTo])

  // Drag to pan, and two-finger pinch on touch screens.
  const drag = useRef<{ x: number; y: number; l: number; t: number } | null>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ d: number; z: number } | null>(null)
  const onPointerDown = (e: React.PointerEvent) => {
    const el = scroller.current
    if (!el) return
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      if (a && b) pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }
      drag.current = null
    } else {
      drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop }
      el.setPointerCapture(e.pointerId)
    }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const el = scroller.current
    if (!el) return
    if (pointers.current.has(e.pointerId))
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pinch.current && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()]
      if (a && b) {
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        zoomTo(pinch.current.z * (d / pinch.current.d), { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
      }
      return
    }
    if (!drag.current) return
    el.scrollLeft = drag.current.l - (e.clientX - drag.current.x)
    el.scrollTop = drag.current.t - (e.clientY - drag.current.y)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) pinch.current = null
    drag.current = null
  }

  const width = base && fit ? base.w * fit * zoom : 0
  const height = base && fit ? base.h * fit * zoom : 0
  const btn =
    'grid size-9 place-items-center rounded-lg text-lg font-semibold text-white hover:bg-white/15 disabled:opacity-40 disabled:hover:bg-transparent'

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={`${title}, full board`}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 flex h-full max-h-none w-full max-w-none flex-col border-0 bg-[#14171c] p-0 text-white backdrop:bg-black/70"
    >
      <header className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-white sm:px-4">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/15"
        >
          <span aria-hidden="true">←</span>
          <span>
            Back<span className="hidden sm:inline"> to case study</span>
          </span>
        </button>
        <p className="hidden min-w-0 flex-1 truncate text-center text-sm text-white/80 md:block">
          {title}
        </p>
        {numPages > 1 && (
          <fieldset className="m-0 ml-auto flex items-center gap-1 border-0 p-0 md:ml-0">
            <legend className="sr-only">Page</legend>
            <button
              type="button"
              className={btn}
              onClick={() => goTo(pageNum - 1)}
              disabled={pageNum <= 1}
              aria-label="Previous page"
            >
              ‹
            </button>
            <span
              className="min-w-16 text-center font-mono text-xs text-white/80"
              aria-live="polite"
            >
              {pageNum} / {numPages}
            </span>
            <button
              type="button"
              className={btn}
              onClick={() => goTo(pageNum + 1)}
              disabled={pageNum >= numPages}
              aria-label="Next page"
            >
              ›
            </button>
          </fieldset>
        )}
        <fieldset
          className={`m-0 flex min-w-0 items-center gap-1 border-0 p-0 ${numPages > 1 ? 'md:ml-2' : 'ml-auto md:ml-0'}`}
        >
          <legend className="sr-only">Zoom</legend>
          <button
            type="button"
            className={btn}
            onClick={() => zoomTo(zoom / 1.4)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="w-14 text-center font-mono text-xs text-white/80" aria-live="polite">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            className={btn}
            onClick={() => zoomTo(zoom * 1.4)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => zoomTo(1)}
            disabled={zoom === 1}
            className="ml-1 hidden rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/15 disabled:opacity-40 disabled:hover:bg-transparent sm:block"
          >
            Fit
          </button>
          <a
            href={src}
            download
            className="ml-1 hidden rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/15 sm:block"
          >
            Download PDF
          </a>
        </fieldset>
      </header>

      <div
        ref={scroller}
        className={`relative flex-1 overflow-auto ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
        style={{ touchAction: 'none' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(e) => zoomTo(zoom >= 3 ? 1 : zoom * 2, { x: e.clientX, y: e.clientY })}
      >
        {error ? (
          <p className="absolute inset-0 grid place-items-center p-6 text-center text-white/80">
            The board couldn’t load.{' '}
            <a href={src} className="underline">
              Open the PDF directly
            </a>
          </p>
        ) : !painted ? (
          <div className="absolute inset-0 grid place-items-center text-sm text-white/70">
            <p className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="size-5 animate-spin rounded-full border-2 border-white/25 border-t-white"
              />
              Loading the board… {progress > 0 && progress < 100 ? `${progress}%` : ''}
            </p>
          </div>
        ) : null}
        <div
          className="flex min-h-full min-w-full items-center justify-center p-4"
          style={{
            width: width ? width + 32 : undefined,
            height: height ? height + 32 : undefined,
          }}
        >
          <canvas
            ref={canvasRef}
            className={`block bg-white shadow-2xl transition-opacity ${painted ? 'opacity-100' : 'opacity-0'}`}
            style={{ width, height }}
            aria-hidden="true"
          />
        </div>
        {rendering && painted && (
          <span className="pointer-events-none fixed right-4 bottom-4 rounded-full bg-black/60 px-3 py-1 text-xs text-white/80">
            Sharpening…
          </span>
        )}
      </div>
      <p className="border-t border-white/10 px-4 py-2 text-center text-xs text-white/60">
        {numPages > 1 && '← / → to change page · '}Drag to move around · pinch, ⌘/Ctrl + scroll or
        double-click to zoom · Esc to go back
      </p>
    </dialog>,
    document.body,
  )
}
