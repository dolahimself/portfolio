import { useId } from 'react'
import type { ChartAxis } from '../content/skills'
import { wrapLabel } from '../lib/wrap-label'

const WIDTH = 360
const HEIGHT = 300
const CX = WIDTH / 2
const CY = 156
const RADIUS = 80
const LABEL_GAP = 22
const LINE_HEIGHT = 15

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/** Point on the chart: axis `i` of `n`, starting at 12 o'clock and going clockwise. */
function point(i: number, n: number, r: number) {
  const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n
  return { x: CX + r * Math.cos(angle), y: CY + r * Math.sin(angle), angle }
}

const toPoints = (pts: { x: number; y: number }[]) =>
  pts.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')

interface RadarChartProps {
  title: string
  axes: ChartAxis[]
  scale?: number
  className?: string
}

/** A self-contained SVG radar (spider) chart. Accessible: the values are read out as text. */
export function RadarChart({ title, axes, scale = 5, className = '' }: RadarChartProps) {
  const id = useId()
  const n = axes.length
  if (n < 3) return null

  const rings = Array.from({ length: scale }, (_, k) =>
    toPoints(axes.map((_, i) => point(i, n, (RADIUS * (k + 1)) / scale))),
  )
  const values = axes.map((axis, i) => point(i, n, (RADIUS * clamp(axis.level, 0, scale)) / scale))
  const summary = axes.map((a) => `${a.label} ${clamp(a.level, 0, scale)} of ${scale}`).join(', ')

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={`h-auto w-full overflow-visible ${className}`}
      role="img"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
    >
      <title id={`${id}-title`}>{`${title} skills chart`}</title>
      <desc id={`${id}-desc`}>{summary}</desc>

      {/* Rings and spokes */}
      <g fill="none" stroke="var(--color-line)">
        {rings.map((pts, k) => (
          <polygon
            key={k}
            points={pts}
            strokeWidth={k === scale - 1 ? 1.5 : 1}
            stroke={k === scale - 1 ? '#cfcfd4' : undefined}
          />
        ))}
        {axes.map((_, i) => {
          const p = point(i, n, RADIUS)
          return <line key={i} x1={CX} y1={CY} x2={p.x} y2={p.y} />
        })}
      </g>

      {/* Values */}
      <g className="radar-shape" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <polygon
          points={toPoints(values)}
          fill="var(--color-accent)"
          fillOpacity={0.12}
          stroke="var(--color-accent)"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {values.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4} fill="var(--color-accent)" />
        ))}
      </g>

      {/* Labels */}
      <g aria-hidden="true" className="fill-muted font-sans" fontSize={13}>
        {axes.map((axis, i) => {
          const p = point(i, n, RADIUS + LABEL_GAP)
          const cos = Math.cos(p.angle)
          const sin = Math.sin(p.angle)
          const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end'
          const lines = wrapLabel(axis.label)
          // Top labels grow upwards, bottom labels downwards, side labels stay centred.
          const blockHeight = (lines.length - 1) * LINE_HEIGHT
          const offsetY = sin < -0.5 ? -blockHeight : sin > 0.5 ? 6 : -blockHeight / 2
          return (
            <text key={i} x={p.x} y={p.y + offsetY + 4} textAnchor={anchor}>
              {lines.map((line, j) => (
                <tspan key={j} x={p.x} dy={j === 0 ? 0 : LINE_HEIGHT}>
                  {line}
                </tspan>
              ))}
            </text>
          )
        })}
      </g>
    </svg>
  )
}
