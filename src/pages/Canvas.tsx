import { ProjectCanvas } from '../components/canvas/ProjectCanvas'
import { site } from '../content/site'
import { caseStudies } from '../lib/case-studies'

export function CanvasPage() {
  return (
    <>
      <title>{`Canvas · ${site.name}`}</title>
      <meta name="description" content={`All of ${site.name}'s projects on one canvas.`} />
      <ProjectCanvas studies={caseStudies} />
    </>
  )
}
