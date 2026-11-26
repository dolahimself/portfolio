import { useMemo, useRef } from 'react'
import { Link } from 'react-router'
import { site } from '../../content/site'
import { INTRO_FRAME, layoutCanvas, type Rect } from '../../lib/canvas-layout'
import type { CaseStudyMeta } from '../../lib/case-studies'
import { CaseCover } from '../CaseCover'
import { useCanvasView } from './useCanvasView'

const DOT_GAP = 24
/** On phones, open on the intro frame (with room for its label and the cursor tag). */
const MOBILE_FOCUS: Rect = {
  x: INTRO_FRAME.x - 12,
  y: INTRO_FRAME.y - 40,
  w: INTRO_FRAME.w + 24,
  h: INTRO_FRAME.h + 60,
}

function Handles() {
  const corner = 'absolute size-2.5 border-[1.5px] border-accent bg-white'
  return (
    <>
      <span className={`${corner} -top-[5px] -left-[5px]`} />
      <span className={`${corner} -top-[5px] -right-[5px]`} />
      <span className={`${corner} -bottom-[5px] -left-[5px]`} />
      <span className={`${corner} -right-[5px] -bottom-[5px]`} />
    </>
  )
}

function FrameLabel({ children, selected = false }: { children: string; selected?: boolean }) {
  return (
    <span
      className={`absolute -top-7 left-0 font-mono text-[13px] whitespace-nowrap ${
        selected ? 'rounded bg-accent px-1.5 py-0.5 text-white' : 'text-muted'
      }`}
    >
      {children}
    </span>
  )
}

function IntroFrame() {
  const { x, y, w, h } = INTRO_FRAME
  return (
    <section
      aria-labelledby="canvas-heading"
      className="absolute flex flex-col justify-center border-[1.5px] border-accent bg-white/60 p-10"
      style={{ left: x, top: y, width: w, height: h }}
    >
      <FrameLabel selected>Intro</FrameLabel>
      <Handles />
      <h1 id="canvas-heading" className="text-5xl leading-[1.05] font-bold tracking-[-0.03em]">
        {site.name}
      </h1>
      <p className="mt-3 text-xs font-bold tracking-[0.14em] text-accent uppercase">
        {site.tagline}
      </p>
      <p className="mt-6 text-[17px] leading-[1.7] text-ink italic">{site.statement}</p>
      <p className="mt-6 flex items-center gap-2 font-mono text-[13px] text-muted">
        <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
        {site.availability}.
      </p>
      <div className="mt-6 flex gap-3 text-sm">
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noreferrer"
          draggable={false}
          className="rounded-full border border-ink px-4 py-2 text-ink hover:border-accent hover:text-accent"
        >
          Résumé ↓
        </a>
        <Link
          to="/contact"
          draggable={false}
          className="rounded-full bg-ink px-4 py-2 text-white hover:bg-accent"
        >
          Contact
        </Link>
      </div>

      {/* Playful multiplayer-style cursor, purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 bottom-24 translate-x-full"
      >
        <svg viewBox="0 0 16 16" className="size-4 text-accent" fill="currentColor">
          <path d="M1 1l5.5 14 2-6 6-2z" />
        </svg>
        <span className="ml-3 rounded bg-accent px-1.5 py-0.5 font-mono text-xs text-white">
          {site.shortName}
        </span>
        <span className="mt-2 ml-3 block rounded-md border border-line bg-white px-2 py-1 font-mono text-xs whitespace-nowrap text-ink shadow-sm">
          Drag, zoom, click anything
        </span>
      </div>
    </section>
  )
}

function ProjectFrame({
  study,
  rect,
  index,
  onFocusFrame,
}: {
  study: CaseStudyMeta
  rect: Rect
  index: number
  onFocusFrame: (rect: Rect) => void
}) {
  return (
    <div
      className="group absolute"
      style={{ left: rect.x, top: rect.y, width: rect.w, height: rect.h }}
    >
      <FrameLabel>{study.company}</FrameLabel>
      <Link
        to={`/work/${study.slug}`}
        draggable={false}
        aria-label={`${study.title}, ${study.company}`}
        onFocus={() => onFocusFrame(rect)}
        className="block size-full overflow-hidden rounded-lg shadow-sm ring-1 ring-black/5 outline-offset-4 transition-shadow group-hover:shadow-lg group-hover:outline-2 group-hover:outline-accent focus-visible:outline-accent"
      >
        <CaseCover study={study} index={index} />
      </Link>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-0 rounded-md bg-accent px-2.5 py-1 font-mono text-xs text-white opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
      >
        Open project →
      </span>
    </div>
  )
}

export function ProjectCanvas({ studies }: { studies: CaseStudyMeta[] }) {
  const containerRef = useRef<HTMLElement>(null)
  const { items, bounds } = useMemo(() => layoutCanvas(studies), [studies])
  const { view, animate, dragging, handlers, zoomBy, fit, reveal } = useCanvasView(
    containerRef,
    bounds,
    MOBILE_FOCUS,
  )

  const transition = animate
    ? 'transition-transform duration-300 ease-out motion-reduce:transition-none'
    : ''

  return (
    // A focusable region so keyboard users can pan and zoom (arrow keys, +, −, 0).
    <section
      ref={containerRef}
      aria-label="Project canvas"
      aria-roledescription="canvas"
      aria-describedby="canvas-help"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      {...handlers}
      className={`relative h-[calc(100svh-var(--header-h))] min-h-[520px] overflow-hidden bg-canvas select-none focus-visible:-outline-offset-4 ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        touchAction: 'none',
        backgroundImage: 'radial-gradient(circle, var(--color-canvas-dot) 1px, transparent 1.2px)',
        backgroundSize: `${DOT_GAP * view.scale}px ${DOT_GAP * view.scale}px`,
        backgroundPosition: `${view.x}px ${view.y}px`,
      }}
    >
      <div
        className={`absolute top-0 left-0 origin-top-left will-change-transform ${transition}`}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      >
        <IntroFrame />
        {items.map(({ item, ...rect }, index) => (
          <ProjectFrame
            key={item.slug}
            study={item}
            rect={rect}
            index={index}
            onFocusFrame={reveal}
          />
        ))}
      </div>

      <p
        id="canvas-help"
        className="absolute top-4 left-4 rounded-full border border-line bg-white/90 px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-muted shadow-sm sm:top-auto sm:bottom-5 sm:left-5"
      >
        <span className="sm:hidden">Drag to pan · pinch to zoom · </span>
        <span className="hidden sm:inline">Drag to pan · Ctrl/⌘ + scroll to zoom · </span>
        <Link to="/work" className="text-ink underline underline-offset-2 hover:text-accent">
          list view
        </Link>
      </p>

      <div className="absolute right-5 bottom-5 flex items-center rounded-full border border-line bg-white/90 font-mono text-xs text-ink shadow-sm">
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => zoomBy(1 / 1.2)}
          className="px-3 py-2 hover:text-accent"
        >
          −
        </button>
        <span className="w-12 text-center tabular-nums" aria-label="Zoom level">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => zoomBy(1.2)}
          className="px-3 py-2 hover:text-accent"
        >
          +
        </button>
        <button
          type="button"
          aria-label="Fit all projects"
          onClick={() => fit()}
          className="border-l border-line px-3 py-2 hover:text-accent"
        >
          Fit
        </button>
      </div>
    </section>
  )
}
