// Generates the Dola logo Lottie animations from the logo's geometry.
//   bun run lottie
// Output: src/assets/lottie/*.json (used by the site) and public/brand/*.json (downloadable).
//
// The logo is drawn as 14-unit strokes along each glyph's centreline (butt caps), which is
// pixel-identical to the filled logo, so a Trim Path can "draw" every bar, arc and ring.
import { mkdirSync, writeFileSync } from 'node:fs'

const BLUE = [0, 108 / 255, 1, 1] // #006cff
const WHITE = [1, 1, 1, 1]
const K = 0.5523 // circle-to-bezier constant

// ---------- geometry helpers (Lottie bezier paths) ----------
const line = (x1, y1, x2, y2) => ({
  i: [
    [0, 0],
    [0, 0],
  ],
  o: [
    [0, 0],
    [0, 0],
  ],
  v: [
    [x1, y1],
    [x2, y2],
  ],
  c: false,
})
/** Half circle from top to bottom, bulging right (D bowl) or left (a bowl). */
const halfCircle = (cx, cy, r, dir = 1) => {
  const k = r * K
  return {
    v: [
      [cx, cy - r],
      [cx + dir * r, cy],
      [cx, cy + r],
    ],
    i: [
      [0, 0],
      [0, -k],
      [dir * k, 0],
    ],
    o: [
      [dir * k, 0],
      [0, k],
      [0, 0],
    ],
    c: false,
  }
}
/** Full circle starting at 12 o'clock, clockwise. */
const circle = (cx, cy, r) => {
  const k = r * K
  return {
    v: [
      [cx, cy - r],
      [cx + r, cy],
      [cx, cy + r],
      [cx - r, cy],
    ],
    i: [
      [-k, 0],
      [0, -k],
      [k, 0],
      [0, k],
    ],
    o: [
      [k, 0],
      [0, k],
      [-k, 0],
      [0, -k],
    ],
    c: true,
  }
}

// ---------- Lottie building blocks ----------
const easeOut = { i: { x: [0.2], y: [1] }, o: { x: [0.6], y: [0] } }
const easeInOut = { i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } }
const keys = (frames, ease = easeOut) => ({
  a: 1,
  k: frames.map(([t, v], idx) =>
    idx < frames.length - 1 ? { t, s: [v], ...ease } : { t, s: [v] },
  ),
})
const still = (v) => ({ a: 0, k: v })
const transform = () => ({
  ty: 'tr',
  p: still([0, 0]),
  a: still([0, 0]),
  s: still([100, 100]),
  r: still(0),
  o: still(100),
  sk: still(0),
  sa: still(0),
})

/** A stroked path whose Trim Path start/end are animated. */
const strokeGroup = (name, path, { color, width, start, end }) => ({
  ty: 'gr',
  nm: name,
  it: [
    { ty: 'sh', nm: 'Path', ks: still(path) },
    { ty: 'tm', nm: 'Trim', s: start ?? still(0), e: end ?? still(100), o: still(0), m: 1 },
    {
      ty: 'st',
      nm: 'Stroke',
      c: still(color),
      o: still(100),
      w: still(width),
      lc: 1,
      lj: 1,
      ml: 4,
    },
    transform(),
  ],
})

const layerTransform = () => ({
  o: still(100),
  r: still(0),
  p: still([0, 0, 0]),
  a: still([0, 0, 0]),
  s: still([100, 100, 100]),
})
const shapeLayer = (ind, name, shapes, op) => ({
  ddd: 0,
  ind,
  ty: 4,
  nm: name,
  sr: 1,
  ks: layerTransform(),
  ao: 0,
  shapes,
  ip: 0,
  op,
  st: 0,
  bm: 0,
})
const animation = (name, w, h, op, layers) => ({
  v: '5.7.4',
  fr: 60,
  ip: 0,
  op,
  w,
  h,
  nm: name,
  ddd: 0,
  assets: [],
  layers,
})

// ---------- 1. Header wordmark: fast draw-on, ends on the static logo ----------
// | ) O | ( |  →  D · o · l · a
function wordmark(color, name) {
  const S = 14
  const R = 43 // centreline radius
  const glyphs = [
    ['D stem', line(7, 100, 7, 0)],
    ['D bowl', halfCircle(24, 50, R, 1)],
    ['o', circle(144, 50, R)],
    ['l', line(221, 100, 221, 0)],
    ['a bowl', halfCircle(298, 50, R, -1)],
    ['a stem', line(315, 100, 315, 0)],
  ]
  const STAGGER = 6 // frames between glyphs (0.1s)
  const DRAW = 18 // frames per glyph (0.3s)
  const OP = 60 // 1s total; the last ~8 frames hold the finished logo
  const shapes = glyphs.map(([nm, path], idx) =>
    strokeGroup(nm, path, {
      color,
      width: S,
      end: keys([
        [idx * STAGGER, 0],
        [idx * STAGGER + DRAW, 100],
      ]),
    }),
  )
  return animation(name, 322, 100, OP, [shapeLayer(1, 'Wordmark', shapes, OP)])
}

// ---------- 2. Loader: the favicon (white D on a blue tile), looping draw / undraw ----------
function loader() {
  const SIZE = 120
  const SCALE = 0.6 // monogram is 60 units tall on a 120 tile, like the favicon
  const S = 14 * SCALE
  const R = 43 * SCALE
  const x0 = (SIZE - 74 * SCALE) / 2 - SIZE * 0.0125 // optical centring, same as favicon
  const y0 = (SIZE - 100 * SCALE) / 2
  const OP = 96 // 1.6s loop

  const draw = (from, to) =>
    keys(
      [
        [from, 0],
        [to, 100],
      ],
      easeInOut,
    )
  const undraw = (from, to) =>
    keys(
      [
        [from, 0],
        [to, 100],
      ],
      easeInOut,
    )
  const stem = strokeGroup('D stem', line(x0 + 7 * SCALE, y0 + 100 * SCALE, x0 + 7 * SCALE, y0), {
    color: WHITE,
    width: S,
    end: draw(0, 18),
    start: undraw(54, 72),
  })
  const bowl = strokeGroup('D bowl', halfCircle(x0 + 24 * SCALE, y0 + 50 * SCALE, R, 1), {
    color: WHITE,
    width: S,
    end: draw(10, 36),
    start: undraw(60, 84),
  })
  const tile = {
    ty: 'gr',
    nm: 'Tile',
    it: [
      {
        ty: 'rc',
        nm: 'Rect',
        d: 1,
        s: still([SIZE, SIZE]),
        p: still([SIZE / 2, SIZE / 2]),
        r: still(SIZE * 0.22),
      },
      { ty: 'fl', nm: 'Fill', c: still(BLUE), o: still(100), r: 1 },
      transform(),
    ],
  }
  return animation('Dola loader', SIZE, SIZE, OP, [
    shapeLayer(1, 'Monogram', [stem, bowl], OP),
    shapeLayer(2, 'Tile', [tile], OP),
  ])
}

const outputs = {
  'dola-wordmark.json': wordmark(BLUE, 'Dola wordmark'),
  'dola-wordmark-white.json': wordmark(WHITE, 'Dola wordmark (white)'),
  'dola-loader.json': loader(),
}
for (const dir of ['src/assets/lottie', 'public/brand']) {
  mkdirSync(dir, { recursive: true })
  for (const [file, data] of Object.entries(outputs))
    writeFileSync(`${dir}/${file}`, JSON.stringify(data))
}
console.log('Wrote', Object.keys(outputs).join(', '))
