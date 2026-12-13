import type { Screen, Stat, Workstream } from '../lib/case-studies'
import { ScreenImage } from './ScreenImage'

const eyebrow = 'text-xs font-bold tracking-[0.14em] text-muted uppercase'

/** A labelled row of stat cards ("What I executed", "Results"). */
export function StatCards({ title, stats }: { title: string; stats: Stat[] }) {
  return (
    <section aria-label={title}>
      <h2 className={eyebrow}>{title}</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <li key={stat.label} className="rounded-xl bg-canvas p-4 sm:p-5">
            <p className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{stat.value}</p>
            <p className="mt-1 text-sm leading-snug text-body">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Captioned screens in a row that scrolls sideways on small screens. */
export function ScreenGallery({ title, screens }: { title: string; screens: Screen[] }) {
  return (
    <section aria-label={title}>
      <h2 className={eyebrow}>{title}</h2>
      <ul className="-mx-6 mt-5 flex snap-x gap-5 overflow-x-auto px-6 pb-4 md:-mx-8 md:px-8">
        {screens.map((screen) => (
          <li key={screen.src} className="w-[190px] shrink-0 snap-start sm:w-[210px]">
            <figure>
              <ScreenImage screen={screen} className="h-auto w-full" />
              {screen.caption && (
                <figcaption className="mt-3 text-[13px] leading-snug text-body">
                  {screen.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** "Workstreams": native disclosure widgets, so they work without JavaScript. */
export function Workstreams({ items }: { items: Workstream[] }) {
  return (
    <section aria-labelledby="workstreams-heading">
      <h2 id="workstreams-heading" className="text-2xl font-bold tracking-tight">
        Workstreams
      </h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {items.map((item, i) => (
          <details key={item.title} className="group py-5" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block text-[11px] font-bold tracking-[0.14em] text-accent uppercase">
                  {item.label}
                </span>
                <span className="mt-1 block text-lg font-semibold text-ink">{item.title}</span>
              </span>
              <span className="flex shrink-0 items-center gap-4">
                {item.metric && (
                  <span className="hidden text-sm font-semibold text-ink sm:inline">
                    {item.metric}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none text-muted transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-body">{item.body}</p>
            {item.metric && (
              <p className="mt-2 text-sm font-semibold text-ink sm:hidden">{item.metric}</p>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
