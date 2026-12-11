import { useState } from 'react'
import { PdfViewer } from './PdfViewer'

/** A preview image of a research board that opens the full PDF in the viewer. */
export function DocPreview({
  src,
  pdf,
  alt,
  title,
  imgClassName = '',
  label = 'Open full board',
}: {
  src: string
  pdf: string
  alt: string
  title: string
  imgClassName?: string
  label?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={`${label}: ${title}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02] ${imgClassName}`}
        />
        <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/10" />
        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
          <svg
            viewBox="0 0 24 24"
            className="size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5M11 8v6M8 11h6" />
          </svg>
          {label}
        </span>
      </button>
      {open && <PdfViewer src={pdf} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}

/** A small text button that opens a PDF in the viewer, e.g. a second board for the same step. */
export function DocButton({ pdf, title, label }: { pdf: string; title: string; label: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
      >
        {label} <span aria-hidden="true">↗</span>
      </button>
      {open && <PdfViewer src={pdf} title={title} onClose={() => setOpen(false)} />}
    </>
  )
}
