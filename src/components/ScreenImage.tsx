import { useState } from 'react'
import type { Screen } from '../lib/case-studies'

/**
 * An app screenshot. Loads the self-hosted copy first and falls back to the original
 * (`remote`) if that file hasn't been downloaded yet.
 */
export function ScreenImage({
  screen,
  className = '',
  decorative = false,
}: {
  screen: Screen
  className?: string
  /** Hide from screen readers when the screen is repeated nearby with a caption. */
  decorative?: boolean
}) {
  const [src, setSrc] = useState(screen.src)
  return (
    <img
      src={src}
      alt={decorative ? '' : screen.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      width={600}
      height={1299}
      onError={() => {
        if (screen.remote && src !== screen.remote) setSrc(screen.remote)
      }}
      className={`aspect-[600/1299] rounded-[1.1rem] bg-white object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)] ${className}`}
    />
  )
}
