import { Hero } from '../components/Hero'
import { WorkGrid } from '../components/WorkGrid'
import { site } from '../content/site'
import { caseStudies } from '../lib/case-studies'

export function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
      <title>{`${site.name} · ${site.role}`}</title>
      <Hero />
      <WorkGrid studies={caseStudies} />
    </div>
  )
}
