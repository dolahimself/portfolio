import { Link } from 'react-router'
import type { CaseStudyMeta } from '../lib/case-studies'
import { CaseCover } from './CaseCover'

export function CaseCard({ study, index }: { study: CaseStudyMeta; index: number }) {
  return (
    <article className="group">
      <Link to={`/work/${study.slug}`} className="block">
        <div className="aspect-[3/2] overflow-hidden rounded-xl bg-line transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg motion-reduce:transform-none">
          <CaseCover study={study} index={index} />
        </div>
        <p className="mt-3 text-sm leading-snug">
          <span className="text-muted">{study.company}</span>{' '}
          <span className="block font-semibold text-ink">{study.title}</span>
        </p>
      </Link>
    </article>
  )
}
