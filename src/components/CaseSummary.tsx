import type { CaseStudyMeta } from '../lib/case-studies'

/** The skimmable summary box at the top of every case study (inverted pyramid). */
export function CaseSummary({ study }: { study: CaseStudyMeta }) {
  const rows: [string, string | undefined][] = [
    ['Role', study.role],
    ['Team', study.team],
    ['Timeline', study.timeline],
    ['Methods', study.methods.join(', ')],
    ['Outcome', study.outcome],
  ]
  return (
    <dl className="grid gap-x-8 gap-y-5 border-y border-line py-8 sm:grid-cols-2">
      {rows
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className={label === 'Outcome' ? 'sm:col-span-2' : undefined}>
            <dt className="text-xs font-bold tracking-[0.14em] text-muted uppercase">{label}</dt>
            <dd
              className={`mt-1 ${label === 'Outcome' ? 'font-semibold text-accent' : 'text-ink'}`}
            >
              {value}
            </dd>
          </div>
        ))}
    </dl>
  )
}
