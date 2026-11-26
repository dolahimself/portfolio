import { WorkGrid } from '../components/WorkGrid'
import { site } from '../content/site'
import { caseStudies } from '../lib/case-studies'

export function Work() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
      <title>{`Work · ${site.name}`}</title>
      <h1 className="pt-16 pb-10 text-4xl font-bold tracking-[-0.02em]">Work</h1>
      <WorkGrid studies={caseStudies} />
    </div>
  )
}
