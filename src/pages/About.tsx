import { BeyondWork } from '../components/BeyondWork'
import { SkillsGrid } from '../components/SkillsGrid'
import { WorkHistory } from '../components/WorkHistory'
import { site } from '../content/site'

export function About() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-20 pb-16 md:px-8">
        <title>{`About · ${site.name}`}</title>
        <article className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-[-0.02em]">About</h1>
          <p className="mt-3 text-xs font-bold tracking-[0.14em] text-accent uppercase">
            {site.tagline}
          </p>
          {/* TODO: review copy before publishing (MSc wording, years of experience). */}
          <div className="mt-10 space-y-6 text-lg">
            <p>
              Hi, I'm {site.name}, a UX design engineer based in {site.location}, completing an MSc
              in UX Design at Wilfrid Laurier University.
            </p>
            <p>
              I started as a software engineer. While leading the mobile team at OmniRetail, which
              the Financial Times ranked Africa's fastest-growing company in 2024 and 2025, I came
              to see user experience as the foundation of every great product. Since then, I've
              focused my career on solving complex interaction problems at scale.
            </p>
            <p>
              I'm comfortable across the full product spectrum: user research, wireframes,
              prototypes and production code. I built OmniRetail's flagship app, OmniPay, from
              scratch, and I maintain the shared SDKs and release pipelines behind its wider product
              ecosystem.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-ink px-5 py-2.5 text-paper hover:bg-accent"
            >
              Résumé (PDF)
            </a>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-ink px-5 py-2.5 text-ink hover:border-accent hover:text-accent"
            >
              Academic CV (PDF)
            </a>
          </div>
        </article>
      </div>
      <WorkHistory />
      <div className="mx-auto w-full max-w-6xl px-6 pb-20 md:px-8">
        <SkillsGrid />
        <BeyondWork />
      </div>
    </>
  )
}
