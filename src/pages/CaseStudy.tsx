import { Link, useParams } from 'react-router'
import { CaseCover } from '../components/CaseCover'
import { CaseSummary } from '../components/CaseSummary'
import { site } from '../content/site'
import { caseStudies, getCaseStudy, getNextCaseStudy } from '../lib/case-studies'
import { NotFound } from './NotFound'

export function CaseStudyPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)
  if (!study) return <NotFound />

  const next = getNextCaseStudy(study.slug)
  const { Content } = study

  return (
    <article className="mx-auto w-full max-w-6xl px-6 py-16 md:px-8">
      <title>{`${study.title} · ${site.name}`}</title>
      <meta name="description" content={study.summary} />
      <Link to="/work" className="text-[13px] text-muted hover:text-accent">
        ← All work
      </Link>
      <header className="mt-8 max-w-3xl">
        <p className="text-xs font-bold tracking-[0.14em] text-accent uppercase">{study.company}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] sm:text-[45px] sm:leading-[1.2]">
          {study.title}
        </h1>
        <p className="mt-6 text-lg italic">{study.summary}</p>
      </header>
      <div className="mt-12 aspect-[3/2] overflow-hidden rounded-xl md:aspect-[21/9]">
        <CaseCover study={study} index={caseStudies.indexOf(study)} />
      </div>
      <div className="mt-12 max-w-3xl">
        <CaseSummary study={study} />
        {study.nda && (
          <p className="mt-6 rounded-xl bg-canvas p-4 text-sm">
            This project is under NDA. Visuals are recreated or redacted.{' '}
            <a href={`mailto:${site.email}`} className="text-accent underline">
              Ask me for a detailed walkthrough.
            </a>
          </p>
        )}
        <div className="prose prose-lg mt-12 max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-accent">
          <Content />
        </div>
      </div>
      {next && (
        <nav aria-label="Next project" className="mt-20 border-t border-line pt-10">
          <p className="text-[13px] text-muted">Next project</p>
          <Link
            to={`/work/${next.slug}`}
            className="mt-1 block text-2xl font-semibold hover:text-accent"
          >
            {next.title} →
          </Link>
        </nav>
      )}
    </article>
  )
}
