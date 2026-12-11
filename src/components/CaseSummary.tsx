import type { CaseStudyMeta } from '../lib/case-studies'
import { Icon, type IconName } from './case/icons'
import { toneAt } from './case/tones'

const label = 'text-xs font-bold tracking-[0.14em] text-muted uppercase'

/** Research methods grouped by phase, one column per phase. */
function MethodGroups({ groups }: { groups: NonNullable<CaseStudyMeta['methodGroups']> }) {
  return (
    <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group, i) => {
        const tone = toneAt(i)
        return (
          <li key={group.label} className="rounded-2xl border border-line bg-paper p-4">
            <div className="flex items-center gap-3">
              <span className={`grid size-9 place-items-center rounded-xl ${tone.bg} ${tone.fg}`}>
                <Icon name={(group.icon ?? 'search') as IconName} />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] text-muted uppercase">
                  Phase {i + 1}
                </p>
                <p className="text-[15px] leading-tight font-semibold text-ink">{group.label}</p>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {group.methods.map((method) => (
                <li key={method} className="flex gap-2 text-sm leading-snug text-body">
                  <span
                    aria-hidden="true"
                    className={`mt-[7px] size-1.5 shrink-0 rounded-full bg-current ${tone.fg}`}
                  />
                  {method}
                </li>
              ))}
            </ul>
          </li>
        )
      })}
    </ol>
  )
}

/** The skimmable summary box at the top of every case study (inverted pyramid). */
export function CaseSummary({ study }: { study: CaseStudyMeta }) {
  const facts: [string, IconName, string | undefined][] = [
    ['Role', 'role', study.role],
    ['Timeline', 'calendar', study.timeline],
    ['Team', 'users', study.teamNote ? undefined : study.team],
    ['Platforms', 'platform', study.platforms?.join(', ')],
  ]
  return (
    <section aria-label="Project summary" className="border-y border-line py-8">
      <dl className="grid gap-4 sm:grid-cols-3">
        {facts
          .filter(([, , value]) => value)
          .map(([name, icon, value]) => (
            <div key={name} className="flex gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-canvas text-ink">
                <Icon name={icon} />
              </span>
              <div>
                <dt className={label}>{name}</dt>
                <dd className="mt-0.5 text-ink">{value}</dd>
              </div>
            </div>
          ))}
      </dl>

      {study.outcome && (
        <div className="mt-6 flex gap-3 rounded-2xl bg-accent-tint p-5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
            <Icon name="trend" />
          </span>
          <div>
            <p className={`${label} !text-accent`}>Outcome</p>
            <p className="mt-1 font-semibold text-ink">{study.outcome}</p>
          </div>
        </div>
      )}

      {study.methods.length > 0 && (
        <div className="mt-8">
          <p className={label}>{study.methodsLabel ?? 'Methods'}</p>
          {study.methodGroups?.length ? (
            <MethodGroups groups={study.methodGroups} />
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.methods.map((method) => (
                <li
                  key={method}
                  className="rounded-full border border-line bg-paper px-3 py-1 text-sm text-ink"
                >
                  {method}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
