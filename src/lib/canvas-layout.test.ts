import { describe, expect, it } from 'vitest'
import { INTRO_FRAME, layoutCanvas } from './canvas-layout'

describe('layoutCanvas', () => {
  const items = Array.from({ length: 7 }, () => ({ canvas: undefined }))

  it('places every item to the right of the intro frame', () => {
    const { items: placed } = layoutCanvas(items)
    expect(placed).toHaveLength(7)
    for (const p of placed) expect(p.x).toBeGreaterThan(INTRO_FRAME.x + INTRO_FRAME.w)
  })

  it('keeps explicit positions', () => {
    const { items: placed } = layoutCanvas([{ canvas: { x: -500, y: 900, w: 200 } }])
    expect(placed[0]).toMatchObject({ x: -500, y: 900, w: 200 })
  })

  it('returns bounds that contain everything', () => {
    const { items: placed, bounds } = layoutCanvas(items)
    for (const r of [INTRO_FRAME, ...placed]) {
      expect(r.x).toBeGreaterThanOrEqual(bounds.x)
      expect(r.y).toBeGreaterThanOrEqual(bounds.y)
      expect(r.x + r.w).toBeLessThanOrEqual(bounds.x + bounds.w)
      expect(r.y + r.h).toBeLessThanOrEqual(bounds.y + bounds.h)
    }
  })

  it('does not overlap auto-placed frames', () => {
    const { items: placed } = layoutCanvas(items)
    for (const a of placed)
      for (const b of placed) {
        if (a === b) continue
        const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
        expect(overlap).toBe(false)
      }
  })
})
