import { describe, expect, it } from 'vitest'
import {
  type CaseStudyMeta,
  caseStudies,
  getCaseStudy,
  getNextCaseStudy,
  metaLine,
} from './case-studies'

describe('case studies', () => {
  it('loads MDX case studies sorted by order', () => {
    expect(caseStudies.length).toBeGreaterThan(0)
    const orders = caseStudies.map((s) => s.order)
    expect(orders).toEqual([...orders].sort((a, b) => a - b))
  })

  it('has unique slugs and the fields cards need', () => {
    const slugs = caseStudies.map((s) => s.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const study of caseStudies) {
      expect(study.title).toBeTruthy()
      expect(study.outcome).toBeTruthy()
      expect(study.tracks.length).toBeGreaterThan(0)
    }
  })

  it('finds a case study by slug and wraps to the next one', () => {
    const first = caseStudies[0]!
    expect(getCaseStudy(first.slug)?.title).toBe(first.title)
    expect(getCaseStudy('missing')).toBeUndefined()
    expect(getNextCaseStudy(caseStudies.at(-1)!.slug)?.slug).toBe(first.slug)
  })

  it('gives every screen alt text, a local path and a fallback', () => {
    for (const study of caseStudies) {
      for (const screen of study.screens ?? []) {
        expect(screen.alt, `${study.slug} ${screen.src}`).toBeTruthy()
        expect(screen.src).toMatch(/^\/screens\/.+\.webp$/)
        expect(screen.remote).toMatch(/^https:\/\//)
      }
    }
  })

  it('lists the mobile projects', () => {
    const mobile = caseStudies.filter((s) => s.tracks.includes('mobile')).map((s) => s.slug)
    expect(mobile).toEqual(
      expect.arrayContaining([
        'omnipay',
        'omniretail-sdks',
        'dos-ros',
        'switch-by-sterling',
        'pakam',
      ]),
    )
  })

  it('builds the project meta line', () => {
    const base: CaseStudyMeta = {
      title: 'T',
      slug: 't',
      company: 'C',
      summary: 'S',
      outcome: 'O',
      role: 'Lead',
      timeline: '2022',
      methods: [],
      tracks: ['mobile'],
      order: 1,
    }
    expect(metaLine(base)).toBe('Lead · 2022')
    expect(
      metaLine({ ...base, kind: 'Core app', platforms: ['iOS', 'Android'], status: 'Live' }),
    ).toBe('Lead, Core app · 2022 · iOS, Android · Live')
  })
})
