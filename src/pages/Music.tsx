import { type KeyboardEvent, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  type MusicPick,
  type MusicTab,
  bonus,
  musicPage,
  musicTabs,
  topTen,
} from '../content/music'
import { site } from '../content/site'

/** Human label for where a link goes, e.g. "Spotify". */
function listenOn(url: string) {
  if (url.includes('spotify.com')) return 'Spotify'
  if (url.includes('music.apple.com')) return 'Apple Music'
  if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube'
  return 'Listen'
}

/** One row: number (or "+1"), optional cover, title and where it opens. The link covers the whole row. */
function PickRow({
  pick,
  marker,
  srPrefix,
}: {
  pick: MusicPick
  marker: string
  srPrefix: string
}) {
  return (
    <li
      className={`relative flex items-center gap-6 border-b border-line py-6 ${
        pick.link ? 'group transition-colors hover:bg-accent-tint/50' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="w-12 shrink-0 font-mono text-2xl text-accent tabular-nums"
      >
        {marker}
      </span>
      {pick.cover && (
        <img
          src={pick.cover}
          alt=""
          loading="lazy"
          className="size-14 shrink-0 rounded-lg object-cover"
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-xl font-semibold text-ink">
          <span className="sr-only">{srPrefix}</span>
          {pick.link ? (
            // The link covers the whole row, so anywhere you click opens it.
            <a
              href={pick.link}
              target="_blank"
              rel="noreferrer"
              className="after:absolute after:inset-0 group-hover:text-accent"
            >
              {pick.title}
              <span className="sr-only"> (opens {listenOn(pick.link)} in a new tab)</span>
            </a>
          ) : (
            pick.title
          )}
        </p>
        {(pick.by || pick.note) && (
          <p className="mt-1 text-sm text-muted">
            {[pick.by, pick.note].filter(Boolean).join(' · ')}
          </p>
        )}
      </div>
      {pick.link && (
        <span aria-hidden="true" className="shrink-0 pr-2 text-sm text-accent">
          {listenOn(pick.link)} ↗
        </span>
      )}
    </li>
  )
}

const isTab = (v: string | null): v is MusicTab => musicTabs.some((t) => t.id === v)

export function Music() {
  // The active tab lives in the URL (?tab=songs), so each list can be shared directly.
  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab')
  const active: MusicTab = isTab(tabParam) ? tabParam : 'artistes'
  const activeIndex = musicTabs.findIndex((t) => t.id === active)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (tab: MusicTab) => setParams(tab === 'artistes' ? {} : { tab }, { replace: true })

  const onKeyDown = (e: KeyboardEvent) => {
    const last = musicTabs.length - 1
    const target = { ArrowRight: activeIndex + 1, ArrowLeft: activeIndex - 1, Home: 0, End: last }[
      e.key
    ]
    if (target === undefined) return
    e.preventDefault()
    const next = (target + musicTabs.length) % musicTabs.length
    const tab = musicTabs[next]
    if (!tab) return
    select(tab.id)
    tabRefs.current[next]?.focus()
  }

  const picks = topTen[active].slice(0, 10)
  const label = musicTabs[activeIndex]?.label ?? ''
  const bonusPick = bonus[active]

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-20 md:px-8">
      <title>{`${musicPage.title} · ${site.name}`}</title>
      <meta name="description" content={musicPage.intro} />
      <Link to="/about" className="text-[13px] text-muted hover:text-accent">
        ← About
      </Link>
      <p className="mt-8 text-xs font-bold tracking-[0.14em] text-accent uppercase">
        Beyond work · Music
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] sm:text-[45px] sm:leading-[1.2]">
        {musicPage.title}
      </h1>
      <p className="mt-6 text-lg italic">{musicPage.intro}</p>
      {musicPage.playlist && (
        <a
          href={musicPage.playlist}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block font-semibold text-accent underline underline-offset-4 hover:no-underline"
        >
          Listen to the playlist ↗
        </a>
      )}

      <div role="tablist" aria-label="Top 10 lists" className="mt-14 flex gap-8">
        {musicTabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`music-tab-${tab.id}`}
            aria-selected={tab.id === active}
            aria-controls="music-panel"
            tabIndex={tab.id === active ? 0 : -1}
            onClick={() => select(tab.id)}
            onKeyDown={onKeyDown}
            className="border-b-2 border-transparent pb-2 text-[15px] text-muted transition-colors hover:text-ink aria-selected:border-accent aria-selected:font-semibold aria-selected:text-ink"
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="music-panel"
        aria-labelledby={`music-tab-${active}`}
        className="mt-6"
      >
        {picks.length === 0 ? (
          <p className="border-t border-line py-10 text-muted">
            My top 10 {label.toLowerCase()} are coming soon.
          </p>
        ) : (
          <ol aria-label={`Top 10 ${label.toLowerCase()}`} className="border-t border-line">
            {picks.map((pick, i) => (
              <PickRow
                key={pick.title}
                pick={pick}
                marker={String(i + 1).padStart(2, '0')}
                srPrefix={`${i + 1}. `}
              />
            ))}
          </ol>
        )}
        {bonusPick && (
          <div className="mt-10">
            <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">Bonus</p>
            <ul
              aria-label={`Bonus ${label.toLowerCase().replace(/s$/, '')}`}
              className="mt-3 border-t border-line"
            >
              <PickRow pick={bonusPick} marker="+1" srPrefix="Bonus: " />
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
