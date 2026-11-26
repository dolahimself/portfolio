export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

interface Positionable {
  canvas?: { x: number; y: number; w?: number }
}

/** The intro frame sits at the canvas origin. */
export const INTRO_FRAME: Rect = { x: 0, y: 0, w: 580, h: 440 }

const FRAME_W = 380
const ASPECT = 2 / 3
const GAP_X = 70
const GAP_Y = 110
const COLUMNS = 3
const START_X = INTRO_FRAME.w + 140
/** Room for frame labels above and the "Open project" pill below. */
const LABEL_SPACE = 40

/**
 * Places items on the canvas. Items with a `canvas` position keep it;
 * the rest flow into staggered columns to the right of the intro frame.
 */
export function layoutCanvas<T extends Positionable>(items: T[]) {
  const placed = items.map((item, index) => {
    const w = item.canvas?.w ?? FRAME_W
    const h = Math.round(w * ASPECT)
    if (item.canvas) return { item, x: item.canvas.x, y: item.canvas.y, w, h }

    const col = index % COLUMNS
    const row = Math.floor(index / COLUMNS)
    const stagger = col % 2 === 1 ? 80 : 0
    return {
      item,
      x: START_X + col * (FRAME_W + GAP_X),
      y: row * (Math.round(FRAME_W * ASPECT) + GAP_Y) + stagger,
      w,
      h,
    }
  })

  const rects: Rect[] = [INTRO_FRAME, ...placed]
  const minX = Math.min(...rects.map((r) => r.x))
  const minY = Math.min(...rects.map((r) => r.y)) - LABEL_SPACE
  const maxX = Math.max(...rects.map((r) => r.x + r.w))
  const maxY = Math.max(...rects.map((r) => r.y + r.h)) + LABEL_SPACE

  return { items: placed, bounds: { x: minX, y: minY, w: maxX - minX, h: maxY - minY } }
}
