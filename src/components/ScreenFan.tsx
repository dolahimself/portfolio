import type { Screen } from '../lib/case-studies'
import { ScreenImage } from './ScreenImage'

/**
 * Three screens side by side, the middle one raised, on the project's tint.
 * Sized by height so they always fit the frame. Used as the card cover and the project-page hero.
 */
export function ScreenFan({
  screens,
  tint = '#f6f5f2',
  size = 'card',
}: {
  screens: Screen[]
  tint?: string | undefined
  size?: 'card' | 'hero'
}) {
  const shown = screens.slice(0, 3)
  const height = size === 'hero' ? 'h-[84%]' : 'h-[80%]'
  return (
    <div
      aria-hidden="true"
      className={`flex size-full items-center justify-center overflow-hidden ${size === 'hero' ? 'gap-[4%]' : 'gap-[5%]'}`}
      style={{ backgroundColor: tint }}
    >
      {shown.map((screen, i) => (
        <ScreenImage
          key={screen.src}
          screen={screen}
          decorative
          className={`${height} w-auto ${shown.length === 3 && i === 1 ? '-translate-y-[5%]' : 'translate-y-[4%]'}`}
        />
      ))}
    </div>
  )
}
