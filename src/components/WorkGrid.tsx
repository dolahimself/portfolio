import { Link, useSearchParams } from 'react-router'
import { type CaseStudyMeta, type Track, trackLabels, tracks } from '../lib/case-studies'
import { CaseCard } from './CaseCard'

type Filter = 'all' | Track
const filters: Filter[] = ['all', ...tracks]

function isTrack(value: string | null): value is Track {
  return (tracks as readonly string[]).includes(value ?? '')
}

/** Project grid with track filters. The filter lives in the URL (?filter=mobile) so it can be linked. */
export function WorkGrid({ studies }: { studies: CaseStudyMeta[] }) {
  const [params, setParams] = useSearchParams()
  const param = params.get('filter')
  const filter: Filter = isTrack(param) ? param : 'all'
  const visible = filter === 'all' ? studies : studies.filter((s) => s.tracks.includes(filter))

  const choose = (f: Filter) =>
    setParams(
      (prev) => {
        const nextParams = new URLSearchParams(prev)
        if (f === 'all') nextParams.delete('filter')
        else nextParams.set('filter', f)
        return nextParams
      },
      { replace: true, preventScrollReset: true },
    )

  return (
    <section aria-label="Work" className="pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <fieldset className="flex flex-wrap gap-x-6 gap-y-2">
          <legend className="sr-only">Filter projects</legend>
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className="border-b border-transparent pb-0.5 text-[13px] text-muted transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            >
              {f === 'all' ? 'Show All' : trackLabels[f]}
            </button>
          ))}
        </fieldset>
        <Link to="/canvas" className="text-[13px] text-muted hover:text-accent">
          Canvas view →
        </Link>
      </div>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((study) => (
          <CaseCard key={study.slug} study={study} index={studies.indexOf(study)} />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="mt-8 text-muted" aria-live="polite">
          No {filter !== 'all' && trackLabels[filter]} projects here yet.
        </p>
      )}
    </section>
  )
}
