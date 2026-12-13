import { Link } from 'react-router'
import { site } from '../content/site'

export function Hero() {
  const initials = site.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <section
      aria-labelledby="hero-heading"
      className="grid items-center gap-12 py-20 md:grid-cols-[1fr_auto] md:py-28"
    >
      <div>
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-[-0.02em] sm:text-[45px] sm:leading-[1.25]"
        >
          {site.name}
        </h1>
        <p className="mt-3 font-display text-xs font-bold tracking-[0.14em] text-accent uppercase">
          {site.tagline}
        </p>
        <p className="mt-8 max-w-xl font-serif text-[17px] leading-[1.75] text-ink italic">
          {site.statement}
        </p>
        {site.experience.length > 0 && (
          <ul
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-sm font-semibold text-muted"
            aria-label="Experience"
          >
            {site.experience.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}

        <Link
          to="/canvas"
          className="mt-10 inline-block font-display text-xs tracking-wide text-ink underline decoration-accent underline-offset-4 hover:text-accent"
        >
          Explore all my projects on a canvas →
        </Link>
      </div>
      <div className="order-first md:order-last">
        {site.portrait ? (
          <img
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            width={640}
            height={640}
            className="size-40 rounded-full object-cover md:size-44"
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid size-40 place-items-center rounded-full bg-neutral-200 font-display text-3xl font-semibold text-neutral-500 md:size-44"
          >
            {initials}
          </div>
        )}
      </div>
    </section>
  )
}
