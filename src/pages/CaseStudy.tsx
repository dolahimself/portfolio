import { Link, useParams } from 'react-router'
import { CaseCover } from '../components/CaseCover'
import { CaseSummary } from '../components/CaseSummary'
import { VideoSummary } from '../components/case/CaseBlocks'
import { ScreenGallery, StatCards, Workstreams } from '../components/ProjectSections'
import { ScreenFan } from '../components/ScreenFan'
import { SectionRail } from '../components/SectionRail'
import { Icon } from '../components/case/icons'
import { site } from '../content/site'
import { caseStudies, getCaseStudy, getNextCaseStudy, metaLine } from '../lib/case-studies'
import { NotFound } from './NotFound'

/**
 * Project page. Short top section for skimmers (title, meta line, one-sentence summary,
 * screens, stat cards), then the story, then workstreams and every screen,
 * after the project pages on layorsalami.com.
 */
export function CaseStudyPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)
  if (!study) return <NotFound />

  const next = getNextCaseStudy(study.slug)
  const { Content } = study
  const screens = study.screens ?? []
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`About ${study.company}: ${study.title}`)}`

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
        <p className="mt-4 text-[13px] text-muted">{metaLine(study)}</p>
        <p className="mt-6 text-lg italic">{study.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={mailto}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            Email me about this project
          </a>
          {study.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      </header>

      {study.video ? (
        <VideoSummary {...study.video} />
      ) : (
        <div className="mt-12 aspect-[3/2] overflow-hidden rounded-xl md:aspect-[21/9]">
          {screens.length ? (
            <ScreenFan screens={screens} tint={study.tint} size="hero" />
          ) : (
            <CaseCover study={study} index={caseStudies.indexOf(study)} />
          )}
        </div>
      )}

      {study.teamNote && (
        <p className="mt-12 flex max-w-3xl items-center gap-3 text-ink">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink text-white">
            <Icon name="users" />
          </span>
          <span className="leading-relaxed">{study.teamNote}</span>
        </p>
      )}

      {Boolean(study.owned?.length || study.results?.length) && (
        <div className={`${study.teamNote ? 'mt-6' : 'mt-12'} grid gap-10 md:grid-cols-2`}>
          {study.owned?.length ? (
            <div>
              <StatCards title="What I executed" stats={study.owned} />
              {study.tools?.length ? (
                <p className="mt-4 text-sm leading-relaxed text-body">
                  <span className="font-semibold text-ink">Tools I used: </span>
                  {study.tools.join(' · ')}
                </p>
              ) : null}
            </div>
          ) : null}
          {study.results?.length ? (
            <StatCards title={study.resultsLabel ?? 'Results'} stats={study.results} />
          ) : null}
        </div>
      )}

      <div className="mt-12">
        <CaseSummary study={study} />
        {study.nda && (
          <p className="mt-6 rounded-xl bg-canvas p-4 text-sm">
            {screens.length
              ? 'Parts of this work are confidential, so I only show what is public. '
              : 'This project is under NDA. Visuals are recreated or redacted. '}
            <a href={mailto} className="text-accent underline">
              Ask me for a detailed walkthrough.
            </a>
          </p>
        )}
      </div>

      {screens.length > 0 && (
        <div className="mt-16">
          <ScreenGallery title="Screens" screens={screens} />
        </div>
      )}

      <SectionRail watch={study.slug} />

      <div className="case-body prose prose-lg mt-12 max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-accent">
        <Content />
      </div>

      {study.workstreams?.length ? (
        <div className="mt-16">
          <Workstreams items={study.workstreams} />
        </div>
      ) : null}

      {next && (
        <nav aria-label="Next project" className="mt-20 border-t border-line pt-10">
          <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Next project</p>
          <Link
            to={`/work/${next.slug}`}
            className="mt-2 block text-2xl font-semibold hover:text-accent"
          >
            {next.title} →
          </Link>
          <p className="mt-2 max-w-2xl text-body">{next.summary}</p>
        </nav>
      )}
    </article>
  )
}
