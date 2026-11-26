import { describe, expect, it } from 'vitest'
import { caseStudies, getCaseStudy, getNextCaseStudy } from './case-studies'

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
})
