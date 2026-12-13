import type { ComponentType } from 'react'

export const tracks = ['ai', 'design', 'research', 'engineering', 'mobile'] as const
export type Track = (typeof tracks)[number]

export const trackLabels: Record<Track, string> = {
  ai: 'AI',
  design: 'Design',
  research: 'Research',
  engineering: 'Engineering',
  mobile: 'Mobile',
}

/** A headline number with a short label, shown as a stat card. */
export interface Stat {
  value: string
  label: string
}

/**
 * One app screen. `src` is the self-hosted copy in /public (run `bun run screens` to download it);
 * `remote` is the original image, used as a fallback until the local file exists.
 */
export interface Screen {
  src: string
  remote?: string
  alt: string
  caption?: string
}

/** A collapsible chunk of the work, e.g. "Foundation" or "Performance". */
export interface Workstream {
  label: string
  title: string
  body: string
  metric?: string
}

export interface ExternalLink {
  label: string
  href: string
}

export interface CaseStudyMeta {
  title: string
  slug: string
  /** Company or context, shown above the title on cards (e.g. "OmniRetail"). */
  company: string
  /** One sentence: the problem and what changed. */
  summary: string
  /** Outcome-first line for skimmers (metric, or qualitative before/after). */
  outcome: string
  role: string
  team?: string
  timeline: string
  methods: string[]
  /** Heading for the methods row in the summary box. Defaults to "Methods". */
  methodsLabel?: string
  /** Optional grouping of the methods by phase; `icon` is an IconName from components/case/icons. */
  methodGroups?: { label: string; icon?: string; methods: string[] }[]
  tracks: Track[]
  order: number
  /** Thumbnail in /public, e.g. /work/omnipay.jpg (3:2 works best). */
  cover?: string
  /** Optional position on the /canvas page, in canvas pixels. Omit for auto layout. */
  canvas?: { x: number; y: number; w?: number }
  /** Confidential work: summarised, details available on request. */
  nda?: boolean
  /** Drafts show in dev only. */
  draft?: boolean

  // Project-page extras (all optional). Layout follows layorsalami.com project pages.
  /** What kind of work this is, e.g. "Core app" or "SDK". Shown in the meta line. */
  kind?: string
  platforms?: string[]
  /** e.g. "Live", "Retired". */
  status?: string
  /** Background tint behind the screens on the cover and hero. */
  tint?: string
  /** A line shown before "What I executed", e.g. to credit the team. */
  teamNote?: string
  /** "What I executed": scope cards. */
  owned?: Stat[]
  /** Tools I used, listed under "What I executed". */
  tools?: string[]
  /** "Results": metric cards. Only numbers you can stand behind. */
  results?: Stat[]
  screens?: Screen[]
  workstreams?: Workstream[]
  /** Store listings or live links. */
  links?: ExternalLink[]
  /** Heading for the results stat cards (default "Results"). */
  resultsLabel?: string
  /** A short video summary, shown in place of the hero image. */
  video?: {
    src: string
    poster: string
    captions?: string
    title: string
    duration: string
    /** The same video on YouTube, linked under the player. */
    youtube?: string
  }
}

export interface CaseStudy extends CaseStudyMeta {
  Content: ComponentType
}

interface MdxModule {
  default: ComponentType
  frontmatter: CaseStudyMeta
}

const modules = import.meta.glob<MdxModule>('../content/case-studies/*.mdx', { eager: true })

export const caseStudies: CaseStudy[] = Object.values(modules)
  .map((mod) => ({ ...mod.frontmatter, Content: mod.default }))
  .filter((study) => import.meta.env.DEV || !study.draft)
  .sort((a, b) => a.order - b.order)

export function getCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  if (index === -1 || caseStudies.length < 2) return undefined
  return caseStudies[(index + 1) % caseStudies.length]
}

/** "Lead Mobile Engineer, Core app · 2022 – Present · iOS, Android · Live" */
export function metaLine(study: CaseStudyMeta): string {
  return [
    study.kind ? `${study.role}, ${study.kind}` : study.role,
    study.timeline,
    study.platforms?.join(', '),
    study.status,
  ]
    .filter(Boolean)
    .join(' · ')
}
