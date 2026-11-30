import { Link } from 'react-router'
import { experience } from '../content/experience'

/**
 * Full-width dark band of company logo tiles, like the client grid on ryanbreaultux.com/about.
 * Each tile has the company name and role underneath so non-designers can read it at a glance,
 * plus a link to the project page when there is one.
 */
export function WorkHistory() {
  return (
    <section aria-labelledby="work-history-heading" className="bg-ink py-16 text-white">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2 id="work-history-heading" className="sr-only">
          Where I’ve worked
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {experience.map((job) => {
            const tile = (
              <span
                className="grid size-20 place-items-center overflow-hidden rounded-2xl bg-white transition-transform group-hover:-translate-y-0.5 motion-reduce:transform-none"
                style={{ padding: job.inset ?? 10 }}
              >
                {job.logo ? (
                  <img src={job.logo} alt="" loading="lazy" className="size-full object-contain" />
                ) : (
                  <span aria-hidden="true" className="text-2xl font-bold tracking-tight text-ink">
                    {job.monogram ?? job.company.slice(0, 2)}
                  </span>
                )}
              </span>
            )
            return (
              <li key={job.company} className="flex flex-col items-center text-center">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group"
                    aria-label={`${job.company} (opens in a new tab)`}
                  >
                    {tile}
                  </a>
                ) : (
                  tile
                )}
                <p className="mt-4 text-sm font-semibold">{job.company}</p>
                <p className="mt-1 text-xs leading-snug text-white/60">{job.role}</p>
                <p className="mt-1 font-mono text-xs text-white/60">{job.period}</p>
                {job.work && (
                  <Link
                    to={job.work}
                    className="mt-3 text-xs text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                    aria-label={`See my work at ${job.company}`}
                  >
                    See the work →
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
