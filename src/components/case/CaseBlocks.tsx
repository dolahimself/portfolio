import type { ReactNode } from 'react'
import { Icon, type IconName } from './icons'
import { DocButton, DocPreview } from './DocPreview'
import { toneAt } from './tones'

/*
 * Building blocks for long-form research case studies, used from MDX.
 * Text-heavy blocks stay inside the reading column; blocks marked "wide" span the page.
 * Every visual has a text equivalent (alt text, captions or table semantics).
 */

const eyebrow = 'text-xs font-bold tracking-[0.14em] uppercase'

/** Numbered section heading with an anchor id, e.g. "02 · Research". */
export function Section({
  id,
  number,
  label,
  title,
}: {
  id: string
  number: string
  label: string
  title: string
}) {
  return (
    <header
      id={id}
      data-section-number={number}
      data-section-label={label}
      className="not-prose mt-24 scroll-mt-28 border-t border-line pt-10"
    >
      <p className={`${eyebrow} text-accent`}>
        {number} · {label}
      </p>
      <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.015em] text-ink sm:text-[34px]">
        {title}
      </h2>
    </header>
  )
}

/** Anchor table of contents shown under the summary. */
export function Contents({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="not-prose mt-10">
      <p className={`${eyebrow} text-muted`}>On this page</p>
      <ol className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        {items.map((item, i) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="text-body hover:text-accent">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>{' '}
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** The short version: a captioned video for visitors who won't read the whole study. */
export function VideoSummary({
  src,
  poster,
  captions,
  title,
  youtube,
}: {
  src: string
  poster: string
  captions?: string
  title: string
  duration: string
  youtube?: string
}) {
  return (
    <figure className="wide not-prose mt-12">
      <div className="overflow-hidden rounded-2xl bg-ink">
        {/* Keyed by src: moving to another case study must load its own video, not keep the last one. */}
        {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- captions are added when provided */}
        <video
          key={src}
          controls
          preload="none"
          playsInline
          poster={poster}
          className="aspect-video w-full"
          aria-label={title}
        >
          <source src={src} type="video/mp4" />
          {captions && (
            <track kind="captions" src={captions} srcLang="en" label="English" default />
          )}
        </video>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-muted">
        <span>
          <span className="font-semibold text-ink">The short version.</span> {title}
        </span>
        {youtube && (
          <a
            href={youtube}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            Watch on YouTube ↗
          </a>
        )}
      </figcaption>
    </figure>
  )
}

/** Four-part summary for skimmers: problem, what we did, what we made, what changed. */
export function Tldr({ items }: { items: { label: string; text: string }[] }) {
  return (
    <div className="wide not-prose mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="bg-paper p-6">
          <p className={`${eyebrow} text-accent`}>{item.label}</p>
          <p className="mt-3 leading-relaxed text-ink">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

/** An image from the project with a caption. `wide` spans the page. */
export function Figure({
  src,
  alt,
  caption,
  wide = false,
  tint,
  scroll = false,
  width,
  height,
}: {
  src: string
  alt: string
  caption?: ReactNode
  wide?: boolean
  tint?: string
  /** For very wide artifacts (sitemaps): scroll sideways instead of shrinking. */
  scroll?: boolean
  width?: number
  height?: number
}) {
  return (
    <figure className={`not-prose my-10 ${wide ? 'wide' : ''}`}>
      <div
        className={`relative overflow-hidden rounded-2xl border border-line ${scroll ? 'overflow-x-auto' : ''}`}
        style={tint ? { backgroundColor: tint } : undefined}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets keyboard users scroll wide artifacts
        tabIndex={scroll ? 0 : undefined}
      >
        <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${alt}`}>
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            width={width}
            height={height}
            className={
              scroll ? 'h-auto max-w-none min-w-[1400px] md:min-w-[2100px]' : 'h-auto w-full'
            }
          />
        </a>
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
      )}
    </figure>
  )
}

/** Two or three images side by side. */
export function FigureRow({
  items,
  caption,
}: {
  items: { src: string; alt: string; label?: string }[]
  caption?: ReactNode
}) {
  return (
    <figure className="wide not-prose my-10">
      <div className={`grid gap-4 ${items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {items.map((item) => (
          <div key={item.src}>
            <a
              href={item.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open full size: ${item.alt}`}
              className="block overflow-hidden rounded-2xl border border-line bg-canvas"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </a>
            {item.label && <p className="mt-2 text-sm font-semibold text-ink">{item.label}</p>}
          </div>
        ))}
      </div>
      {caption && (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
      )}
    </figure>
  )
}

/** A short highlighted note. */
export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="not-prose my-8 flex gap-4 rounded-2xl border border-line bg-paper p-5 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.25)] sm:p-6">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-tint text-accent">
        <Icon name="note" />
      </span>
      <div>
        <p className={`${eyebrow} text-accent`}>{label}</p>
        <div className="mt-1.5 leading-relaxed text-ink">{children}</div>
      </div>
    </aside>
  )
}

/** One big quote, used sparingly. */
export function PullQuote({ quote, who }: { quote: string; who: string }) {
  return (
    <figure className="not-prose my-14">
      <blockquote className="text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-[30px]">
        <span aria-hidden="true" className="text-accent">
          “
        </span>
        {quote}
        <span aria-hidden="true" className="text-accent">
          ”
        </span>
      </blockquote>
      <figcaption className="mt-4 text-sm text-muted">{who}</figcaption>
    </figure>
  )
}

const quoteTones = ['#fff4d6', '#e6f0ff', '#fde8e2', '#e7f4e2', '#efe8fb', '#f6f5f2']

/** A wall of short participant quotes, attributed by role only. */
export function QuoteWall({ quotes }: { quotes: { quote: string; who: string }[] }) {
  return (
    <ul className="wide not-prose my-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
      {quotes.map((q, i) => (
        <li
          key={q.quote}
          className="mb-4 break-inside-avoid rounded-2xl p-5"
          style={{ backgroundColor: quoteTones[i % quoteTones.length] }}
        >
          <blockquote className="leading-snug font-semibold text-ink">“{q.quote}”</blockquote>
          <p className="mt-3 text-xs font-bold tracking-[0.1em] text-muted uppercase">{q.who}</p>
        </li>
      ))}
    </ul>
  )
}

/** Research methods as a sequence: what we did, with whom, and why. */
export function Methods({
  items,
}: {
  items: { count: string; name: string; who: string; why: string }[]
}) {
  return (
    <ol className="wide not-prose my-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.name} className="flex flex-col rounded-2xl border border-line p-6">
          <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-accent">{item.count}</p>
          <p className="mt-1 text-lg font-semibold text-ink">{item.name}</p>
          <p className="mt-2 text-sm text-muted">{item.who}</p>
          <p className="mt-4 border-t border-line pt-4 text-[15px] leading-relaxed text-body">
            <span className="font-semibold text-ink">Why: </span>
            {item.why}
          </p>
        </li>
      ))}
    </ol>
  )
}

/** Horizontal bars for survey results. Each bar reads out as "label: n of total (pct)". */
export function Bars({
  title,
  note,
  items,
  percent = false,
}: {
  title: string
  note?: string
  items: { label: string; n: number; of: number }[]
  /** Show only the percentage (when the survey reported shares, not counts). */
  percent?: boolean
}) {
  return (
    <figure className="not-prose my-10 rounded-2xl border border-line p-6">
      <figcaption>
        <p className="font-semibold text-ink">{title}</p>
        {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      </figcaption>
      <ul className="mt-5 space-y-4">
        {items.map((item) => {
          const pct = Math.round((item.n / item.of) * 100)
          return (
            <li key={item.label}>
              <div className="flex items-baseline justify-between gap-4 text-[15px]">
                <span className="text-body">{item.label}</span>
                <span className="shrink-0 font-mono text-sm text-ink">
                  {percent ? `${pct}%` : `${item.n}/${item.of} · ${pct}%`}
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-canvas"
                aria-hidden="true"
              >
                <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}

/** A row of big numbers. */
export function Numbers({
  items,
  wide = true,
}: {
  items: { value: string; label: string }[]
  wide?: boolean
}) {
  return (
    <dl
      className={`not-prose my-10 grid gap-3 ${wide ? 'wide sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'}`}
    >
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl bg-canvas p-5">
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <span className="block text-3xl font-bold tracking-tight text-ink">{item.value}</span>
            <span className="mt-1 block text-sm leading-snug text-body">{item.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** The director's manual thank-you workflow, step by step, with measured time per step. */
export function Workflow({
  title,
  steps,
  footer,
}: {
  title: string
  steps: { step: string; tool: string; time: string }[]
  footer?: ReactNode
}) {
  return (
    <figure className="wide not-prose my-10 rounded-2xl bg-ink p-6 text-white sm:p-8">
      <figcaption className={`${eyebrow} text-accent-light`}>{title}</figcaption>
      <ol className="mt-6 grid gap-3 md:grid-cols-5">
        {steps.map((s, i) => (
          <li key={s.step} className="relative rounded-xl bg-white/[0.07] p-4">
            <p className="font-mono text-xs text-white/50">Step {i + 1}</p>
            <p className="mt-2 font-semibold">{s.step}</p>
            <p className="mt-1 text-sm text-white/60">{s.tool}</p>
            <p className="mt-4 font-mono text-sm text-accent-light">{s.time}</p>
          </li>
        ))}
      </ol>
      {footer && <div className="mt-6 text-[15px] leading-relaxed text-white/80">{footer}</div>}
    </figure>
  )
}

/** A journey map: stages across, rows down, with an emotion line. */
export function JourneyMap({
  stages,
  rows,
  feelings,
}: {
  stages: string[]
  rows: { label: string; cells: string[] }[]
  /** -2 (low) to 2 (high), one per stage, plus a short thought. */
  feelings: { score: number; thought: string }[]
}) {
  return (
    <figure className="wide not-prose my-10">
      <div className="relative overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[860px] border-collapse text-left text-sm">
          <caption className="sr-only">Journey map of the monthly donation flow, by stage</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="w-36 bg-ink p-3 text-xs font-bold tracking-[0.1em] text-white uppercase"
              >
                Stage
              </th>
              {stages.map((s) => (
                <th key={s} scope="col" className="bg-ink p-3 font-semibold text-white">
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <th
                scope="row"
                className="bg-canvas p-3 text-xs font-bold tracking-[0.1em] text-muted uppercase"
              >
                Feeling
              </th>
              {feelings.map((f, i) => (
                <td key={stages[i]} className="p-3 align-top">
                  <span
                    className="inline-block rounded-full px-2 py-0.5 font-mono text-xs"
                    style={{
                      backgroundColor:
                        f.score < 0 ? '#fde8e2' : f.score > 0 ? '#e7f4e2' : '#f6f5f2',
                      color: f.score < 0 ? '#9a3412' : f.score > 0 ? '#166534' : '#444',
                    }}
                  >
                    {f.score < 0 ? 'Low' : f.score > 0 ? 'Good' : 'Neutral'}
                  </span>
                  <p className="mt-2 text-body italic">“{f.thought}”</p>
                </td>
              ))}
            </tr>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line last:border-0">
                <th
                  scope="row"
                  className="bg-canvas p-3 text-xs font-bold tracking-[0.1em] text-muted uppercase"
                >
                  {r.label}
                </th>
                {r.cells.map((c, i) => (
                  <td key={`${r.label}-${stages[i]}`} className="p-3 align-top text-body">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

/** A numbered insight: the headline, the evidence, and what it meant for the design. */
export function Insights({
  items,
}: {
  items: { who: string; title: string; evidence: string; soWhat: string }[]
}) {
  return (
    <ol className="wide not-prose my-10 grid gap-4 md:grid-cols-2">
      {items.map((item, i) => (
        <li key={item.title} className="flex flex-col rounded-2xl border border-line p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="grid size-9 place-items-center rounded-full bg-accent font-bold text-white">
              {i + 1}
            </span>
            <span className={`${eyebrow} text-muted`}>{item.who}</span>
          </div>
          <p className="mt-4 text-xl leading-snug font-bold tracking-tight text-ink">
            {item.title}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-body">{item.evidence}</p>
          <p className="mt-auto pt-5">
            <span className="block rounded-xl bg-accent-tint p-4 text-[15px] leading-relaxed text-ink">
              <span className="font-bold">So what: </span>
              {item.soWhat}
            </span>
          </p>
        </li>
      ))}
    </ol>
  )
}

/** Tensions the design had to hold, shown as "A vs B" pairs. */
export function Tensions({ items }: { items: { a: string; b: string; note: string }[] }) {
  return (
    <ul className="wide not-prose my-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((t) => (
        <li key={t.a} className="rounded-2xl bg-[#efe8fb] p-5">
          <p className="font-bold text-ink">
            {t.a} <span className="font-mono text-xs text-muted">vs</span> {t.b}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-body">{t.note}</p>
        </li>
      ))}
    </ul>
  )
}

const verdictStyle: Record<string, string> = {
  supported: 'bg-[#e7f4e2] text-[#166534]',
  partly: 'bg-[#fff4d6] text-[#854d0e]',
  'not supported': 'bg-[#fde8e2] text-[#9a3412]',
  untested: 'bg-canvas text-muted',
}

/** What we assumed going in, and what the research said. */
export function Assumptions({
  items,
}: {
  items: {
    claim: string
    verdict: 'supported' | 'partly' | 'not supported' | 'untested'
    note: string
  }[]
}) {
  return (
    <div className="not-prose my-10 overflow-hidden rounded-2xl border border-line">
      <table className="w-full border-collapse text-left text-[15px]">
        <caption className="sr-only">Assumptions we checked and what the research showed</caption>
        <thead className="bg-canvas text-xs font-bold tracking-[0.1em] text-muted uppercase">
          <tr>
            <th scope="col" className="p-3">
              We assumed
            </th>
            <th scope="col" className="p-3">
              Verdict
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a.claim} className="border-t border-line align-top">
              <td className="p-3">
                <p className="font-semibold text-ink">{a.claim}</p>
                <p className="mt-1 text-sm text-muted">{a.note}</p>
              </td>
              <td className="p-3">
                <span
                  className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap capitalize ${verdictStyle[a.verdict]}`}
                >
                  {a.verdict}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** How-might-we questions. */
export function Hmw({ items }: { items: string[] }) {
  return (
    <ul className="wide not-prose my-10 grid gap-4 md:grid-cols-3">
      {items.map((q) => (
        <li
          key={q}
          className="rounded-2xl bg-ink p-6 text-lg leading-snug font-semibold text-white"
        >
          <span className="block text-xs font-bold tracking-[0.14em] text-accent-light uppercase">
            How might we
          </span>
          <span className="mt-2 block">{q}</span>
        </li>
      ))}
    </ul>
  )
}

/** The concepts we explored, with the one we took forward marked. */
export function Concepts({
  items,
}: {
  items: {
    name: string
    idea: string
    img: string
    alt: string
    verdict: string
    chosen?: boolean
  }[]
}) {
  return (
    <ul className="wide not-prose my-10 grid gap-4 md:grid-cols-3">
      {items.map((c) => (
        <li
          key={c.name}
          className={`flex flex-col overflow-hidden rounded-2xl border ${c.chosen ? 'border-accent ring-2 ring-accent' : 'border-line'}`}
        >
          <div className="aspect-[4/3] overflow-hidden bg-canvas">
            <img
              src={c.img}
              alt={c.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-bold text-ink">{c.name}</p>
              {c.chosen && (
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-white">
                  Taken forward
                </span>
              )}
            </div>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{c.idea}</p>
            <p className="mt-auto pt-4 text-sm text-muted">{c.verdict}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

/** The end-to-end service: who does what, in which tool. */
export function ServiceFlow({
  steps,
}: {
  steps: {
    who: string
    what: string
    tool: string
    lane: 'worker' | 'foundation' | 'donor' | 'system'
  }[]
}) {
  const lane: Record<string, string> = {
    worker: 'bg-[#e7f4e2]',
    foundation: 'bg-accent-tint',
    donor: 'bg-[#fff4d6]',
    system: 'bg-canvas',
  }
  return (
    <ol className="wide not-prose my-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
      {steps.map((s, i) => (
        <li key={s.what} className={`relative flex flex-col rounded-2xl p-4 ${lane[s.lane]}`}>
          <span className="font-mono text-xs text-muted">{i + 1}</span>
          <span className="mt-2 text-xs font-bold tracking-[0.1em] text-muted uppercase">
            {s.who}
          </span>
          <span className="mt-1 leading-snug font-semibold text-ink">{s.what}</span>
          <span className="mt-auto pt-3 text-xs text-body">{s.tool}</span>
        </li>
      ))}
    </ol>
  )
}

/** Usability-test tasks with a 7-point ease rating (SEQ). */
export function TaskResults({
  title,
  items,
}: {
  title: string
  items: { task: string; score?: number; note: string }[]
}) {
  return (
    <figure className="not-prose my-10 overflow-hidden rounded-2xl border border-line">
      <figcaption className="bg-canvas p-4 font-semibold text-ink">{title}</figcaption>
      <ul>
        {items.map((t) => (
          <li
            key={t.task}
            className="grid gap-2 border-t border-line p-4 sm:grid-cols-[1fr_7.5rem]"
          >
            <div>
              <p className="font-semibold text-ink">{t.task}</p>
              <p className="mt-1 text-sm leading-relaxed text-body">{t.note}</p>
            </div>
            {t.score !== undefined ? (
              <div className="sm:text-right">
                <span className="font-mono text-sm text-ink">{t.score}/7</span>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${t.score >= 6 ? 'bg-[#16a34a]' : t.score >= 4 ? 'bg-[#f59e0b]' : 'bg-[#dc2626]'}`}
                    style={{ width: `${(t.score / 7) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="self-start sm:text-right">
                <span className="inline-block rounded-full border border-line bg-canvas px-2.5 py-1 text-xs leading-none font-semibold whitespace-nowrap text-body">
                  Feedback only
                </span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </figure>
  )
}

/** What testing showed, and what we changed because of it. */
export function Changes({
  round,
  who,
  items,
}: {
  round: string
  who: string
  items: { heard: string; changed: string }[]
}) {
  return (
    <section
      aria-label={round}
      className="wide not-prose my-10 overflow-hidden rounded-2xl border border-line"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-2 bg-ink px-5 py-4 text-white">
        <p className="font-bold">{round}</p>
        <p className="text-sm text-white/60">{who}</p>
      </header>
      <div className="hidden grid-cols-2 bg-canvas text-xs font-bold tracking-[0.1em] text-muted uppercase md:grid">
        <p className="p-3">What we heard or saw</p>
        <p className="p-3">What we changed</p>
      </div>
      <ul>
        {items.map((c) => (
          <li key={c.heard} className="grid border-t border-line md:grid-cols-2">
            <p className="p-4 text-[15px] leading-relaxed text-body">
              <span className="mr-1 font-bold text-[#9a3412] md:hidden">Heard:</span>
              {c.heard}
            </p>
            <p className="bg-[#f3faf1] p-4 text-[15px] leading-relaxed text-ink">
              <span className="mr-1 font-bold text-[#166534]">→</span>
              {c.changed}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A simple table for costs and tool mapping. */
export function DataTable({
  caption,
  head,
  rows,
  foot,
}: {
  caption: string
  head: string[]
  rows: string[][]
  foot?: string[]
}) {
  return (
    <figure className="not-prose relative my-10 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full border-collapse text-left text-[15px]">
        <caption className="bg-canvas p-4 text-left font-semibold text-ink">{caption}</caption>
        <thead className="text-xs font-bold tracking-[0.1em] text-muted uppercase">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-t border-line p-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join('|')} className="border-t border-line align-top">
              {r.map((c, i) => (
                <td
                  key={`${r[0]}-${head[i]}`}
                  className={`p-3 ${i === 0 ? 'font-semibold text-ink' : 'text-body'}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {foot && (
          <tfoot>
            <tr className="border-t-2 border-ink">
              {foot.map((c, i) => (
                <td key={`foot-${head[i]}`} className="p-3 font-bold text-ink">
                  {c}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </figure>
  )
}

/** Lessons, as short headed cards. */
export function Lessons({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="wide not-prose my-10 grid gap-4 md:grid-cols-2">
      {items.map((l) => (
        <li key={l.title} className="rounded-2xl border border-line p-6">
          <p className="text-lg font-bold text-ink">{l.title}</p>
          <p className="mt-2 leading-relaxed text-body">{l.text}</p>
        </li>
      ))}
    </ul>
  )
}

const kindStyle: Record<string, string> = {
  Qualitative: 'bg-[#efe8fb] text-[#5b21b6]',
  Quantitative: 'bg-accent-tint text-accent',
  'Desk research': 'bg-[#fff4d6] text-[#854d0e]',
  Mixed: 'bg-[#e7f4e2] text-[#166534]',
}

/** The mix of methods, grouped by the kind of evidence each produced. */
export function MethodMix({
  groups,
  why,
}: {
  groups: { kind: string; question: string; methods: { name: string; count: string }[] }[]
  why?: string
}) {
  return (
    <div className="wide not-prose my-10">
      <div className="grid gap-4 md:grid-cols-3">
        {groups.map((g) => (
          <section key={g.kind} aria-label={g.kind} className="rounded-2xl border border-line p-6">
            <span
              className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${kindStyle[g.kind] ?? 'bg-canvas'}`}
            >
              {g.kind}
            </span>
            <p className="mt-3 text-lg leading-snug font-semibold text-ink">{g.question}</p>
            <ul className="mt-4 divide-y divide-line">
              {g.methods.map((m) => (
                <li
                  key={m.name}
                  className="flex items-baseline justify-between gap-4 py-2.5 text-[15px]"
                >
                  <span className="text-body">{m.name}</span>
                  <span className="shrink-0 font-mono text-sm font-semibold text-ink">
                    {m.count}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {why && <p className="mt-4 text-[15px] leading-relaxed text-muted">{why}</p>}
    </div>
  )
}

interface TimelineStage {
  method: string
  kind: string
  how: string
  /** A preview of the real board; `pdf` opens the full board in the viewer, `more` adds extra boards. */
  artifact?: {
    src: string
    alt: string
    caption: string
    pdf?: string
    more?: { pdf: string; label: string }[]
  }
  stats?: { value: string; label: string }[]
  got: string[]
  next: string
}

/**
 * The research timeline: phases in order, and for each method how we ran it, the real artifact,
 * what we got from it, and what it led to next.
 */
export function ResearchTimeline({
  phases,
  note,
}: {
  phases: { label: string; dates: string; milestone?: string; stages: TimelineStage[] }[]
  note?: string
}) {
  // Running stage number across phases, e.g. 01–12.
  const offsets = phases.map((_, i) =>
    phases.slice(0, i).reduce((sum, ph) => sum + ph.stages.length, 0),
  )
  return (
    <div className="wide not-prose my-12">
      {note && <p className="mb-8 text-sm text-muted">{note}</p>}
      <ol className="space-y-16">
        {phases.map((phase, p) => (
          <li key={phase.label} className="grid gap-6 lg:grid-cols-[14rem_1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-xs text-muted">Phase {p + 1}</p>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-ink">{phase.label}</h3>
              <p className="mt-1 font-semibold text-accent">{phase.dates}</p>
              {phase.milestone && (
                <p className="mt-2 text-sm leading-snug text-muted">{phase.milestone}</p>
              )}
            </div>
            <ol className="relative space-y-6 border-l-2 border-line pl-6 lg:pl-8">
              {phase.stages.map((s, si) => {
                const n = (offsets[p] ?? 0) + si + 1
                return (
                  <li key={s.method} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[33px] grid size-4 place-items-center rounded-full border-2 border-accent bg-paper lg:-left-[41px]"
                    />
                    <article className="overflow-hidden rounded-2xl border border-line">
                      <div
                        className={`grid ${s.artifact ? 'md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]' : ''}`}
                      >
                        {s.artifact && (
                          <figure className="flex flex-col border-b border-line bg-canvas md:border-r md:border-b-0">
                            <div className="p-3 sm:p-4 md:sticky md:top-24">
                              {s.artifact.pdf ? (
                                <DocPreview
                                  src={s.artifact.src}
                                  pdf={s.artifact.pdf}
                                  alt={s.artifact.alt}
                                  title={s.method}
                                  imgClassName="max-h-[30rem] object-contain bg-paper"
                                />
                              ) : (
                                <img
                                  src={s.artifact.src}
                                  alt={s.artifact.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-auto max-h-80 w-auto max-w-full rounded-lg shadow-sm"
                                />
                              )}
                            </div>
                            <figcaption className="px-4 pb-4 text-xs leading-snug text-muted">
                              {s.artifact.caption}
                              {s.artifact.more?.length ? (
                                <span className="mt-2 flex flex-wrap gap-2">
                                  {s.artifact.more.map((doc) => (
                                    <DocButton
                                      key={doc.pdf}
                                      pdf={doc.pdf}
                                      title={`${s.method}: ${doc.label}`}
                                      label={doc.label}
                                    />
                                  ))}
                                </span>
                              ) : null}
                            </figcaption>
                          </figure>
                        )}
                        <div className="p-6">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs text-muted">
                              {String(n).padStart(2, '0')}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${kindStyle[s.kind] ?? 'bg-canvas'}`}
                            >
                              {s.kind}
                            </span>
                          </div>
                          <h4 className="mt-3 text-xl font-bold tracking-tight text-ink">
                            {s.method}
                          </h4>
                          <p className="mt-2 text-[15px] leading-relaxed text-body">
                            <span className="font-semibold text-ink">How: </span>
                            {s.how}
                          </p>
                          {s.stats && (
                            <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                              {s.stats.map((st) => (
                                <div key={st.label} className="rounded-xl bg-canvas p-3">
                                  <dt className="sr-only">{st.label}</dt>
                                  <dd>
                                    <span className="block text-xl font-bold tracking-tight text-ink">
                                      {st.value}
                                    </span>
                                    <span className="mt-0.5 block text-xs leading-snug text-body">
                                      {st.label}
                                    </span>
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          )}
                          <p className="mt-4 text-xs font-bold tracking-[0.12em] text-muted uppercase">
                            What we got
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {s.got.map((g) => (
                              <li key={g} className="flex gap-2 text-[15px] leading-snug text-body">
                                <span
                                  aria-hidden="true"
                                  className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent"
                                />
                                {g}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-5 rounded-xl bg-accent-tint p-3.5 text-[15px] leading-snug text-ink">
                            <span className="font-bold">What it led to → </span>
                            {s.next}
                          </p>
                        </div>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Triangulation: which methods backed each finding, and how we know. */
export function EvidenceMatrix({
  methods,
  rows,
}: {
  methods: string[]
  rows: { finding: string; how: string; by: string[] }[]
}) {
  return (
    <figure className="wide not-prose my-10">
      <div className="relative overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[880px] border-collapse text-left text-[15px]">
          <caption className="sr-only">Which research methods supported each finding</caption>
          <thead>
            <tr className="bg-ink text-white">
              <th scope="col" className="p-3 text-xs font-bold tracking-[0.1em] uppercase">
                Finding
              </th>
              {methods.map((m) => (
                <th key={m} scope="col" className="w-24 p-3 text-center text-xs font-semibold">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.finding} className="border-t border-line align-top">
                <th scope="row" className="p-3 text-left font-normal">
                  <span className="block font-semibold text-ink">{r.finding}</span>
                  <span className="mt-1 block text-sm text-muted">{r.how}</span>
                </th>
                {methods.map((m) => {
                  const yes = r.by.includes(m)
                  return (
                    <td key={m} className="p-3 text-center">
                      {yes ? (
                        <>
                          <span
                            className="inline-block size-4 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Supported by {m}</span>
                        </>
                      ) : (
                        <>
                          <span
                            className="inline-block size-4 rounded-full border border-line"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Not used for this finding</span>
                        </>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

/** The brief, framed as the question we were handed. */
export function Brief({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose my-8 flex gap-4 rounded-2xl bg-ink p-6 text-white">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10">
        <Icon name="flag" />
      </span>
      <div>
        <p className={`${eyebrow} text-accent-light`}>The brief</p>
        <div className="mt-1.5 text-lg leading-snug font-semibold">{children}</div>
      </div>
    </aside>
  )
}

/** Fixed constraints as small icon cards. */
export function Constraints({
  title,
  items,
}: {
  title: string
  items: { icon: string; title: string; text: string }[]
}) {
  return (
    <section className="not-prose my-8" aria-label={title}>
      <p className={`${eyebrow} text-muted`}>{title}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item, i) => {
          const tone = toneAt(i)
          return (
            <li key={item.title} className="flex gap-3 rounded-2xl border border-line p-4">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone.bg} ${tone.fg}`}
              >
                <Icon name={item.icon as IconName} />
              </span>
              <div>
                <p className="font-semibold leading-snug text-ink">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-body">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** What we borrowed from each benchmark, plus the platforms we compared. */
export function Benchmarks({
  items,
  platforms,
  note,
}: {
  items: { name: string; lesson: string; detail: string }[]
  platforms?: string[]
  note?: string
}) {
  return (
    <div className="not-prose my-8">
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item, i) => {
          const tone = toneAt(i)
          return (
            <li key={item.name} className="rounded-2xl border border-line p-4">
              <p className="text-xs font-semibold text-muted">{item.name}</p>
              <p
                className={`mt-2 inline-block rounded-lg px-2.5 py-1 text-sm font-bold ${tone.bg} ${tone.fg}`}
              >
                {item.lesson}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-body">{item.detail}</p>
            </li>
          )
        })}
      </ul>
      {platforms?.length ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-canvas p-4">
          <span className="mr-1 text-sm font-semibold text-ink">Platforms compared:</span>
          {platforms.map((platform) => (
            <span
              key={platform}
              className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink"
            >
              {platform}
            </span>
          ))}
        </div>
      ) : null}
      {note && <KeyInsight label="The gap we found">{note}</KeyInsight>}
    </div>
  )
}

/** Numbered next steps with icons. */
export function NextSteps({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <ol className="not-prose my-8 grid gap-3 sm:grid-cols-2">
      {items.map((item, i) => {
        const tone = toneAt(i)
        return (
          <li key={item.title} className="relative rounded-2xl border border-line p-5">
            <span className="absolute top-4 right-5 font-mono text-xs text-muted">0{i + 1}</span>
            <span className={`grid size-10 place-items-center rounded-xl ${tone.bg} ${tone.fg}`}>
              <Icon name={item.icon as IconName} />
            </span>
            <p className="mt-3 leading-snug font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-body">{item.text}</p>
          </li>
        )
      })}
    </ol>
  )
}

/** A full research board: a sharp preview that opens the PDF so readers can zoom in. */
export function Board({
  src,
  pdf,
  alt,
  title,
  caption,
}: {
  src: string
  pdf: string
  alt: string
  title: string
  caption: string
}) {
  return (
    <figure className="wide not-prose my-10">
      <div className="rounded-2xl border border-line bg-canvas p-3 sm:p-4">
        <DocPreview src={src} pdf={pdf} alt={alt} title={title} />
      </div>
      <figcaption className="mt-3 text-sm leading-snug text-muted">{caption}</figcaption>
    </figure>
  )
}

/** One key takeaway, stated big, with a short label. */
export function KeyInsight({ label, children }: { label: string; children: ReactNode }) {
  return (
    <aside className="not-prose relative my-10 overflow-hidden rounded-3xl bg-ink px-6 py-7 text-white sm:px-9 sm:py-9">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-accent/30 blur-3xl"
      />
      <div className="relative flex gap-4 sm:gap-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-white">
          <Icon name="spark" className="size-6" />
        </span>
        <div>
          <p className={`${eyebrow} text-accent-light`}>{label}</p>
          <div className="mt-2 text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
            {children}
          </div>
        </div>
      </div>
    </aside>
  )
}
