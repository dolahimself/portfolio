// The Dola wordmark: D·o·l·a built from bars and arcs (1s and 0s).
// Geometry matches the master in Figma ("Dola — Logo" → Logo component). Colour follows `currentColor`.
const WORDMARK =
  'M0 0H14V100H0ZM24 0A50 50 0 0 1 24 100L24 86A36 36 0 0 0 24 14ZM144 0A50 50 0 1 1 144 100A50 50 0 1 1 144 0ZM144 14A36 36 0 1 0 144 86A36 36 0 1 0 144 14ZM214 0H228V100H214ZM298 0A50 50 0 0 0 298 100L298 86A36 36 0 0 1 298 14ZM308 0H322V100H308Z'
const MONOGRAM = 'M0 0H14V100H0ZM24 0A50 50 0 0 1 24 100L24 86A36 36 0 0 0 24 14Z'

interface LogoProps {
  variant?: 'wordmark' | 'monogram'
  className?: string
  /** Accessible name. Omit when the logo is decorative or already labelled by its parent. */
  title?: string
}

export function Logo({ variant = 'wordmark', className = '', title }: LogoProps) {
  const isWordmark = variant === 'wordmark'
  return (
    <svg
      viewBox={isWordmark ? '0 0 322 100' : '0 0 74 100'}
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={isWordmark ? WORDMARK : MONOGRAM} fillRule="evenodd" />
    </svg>
  )
}
