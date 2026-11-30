import type { CaseStudyMeta } from '../lib/case-studies'
import { ScreenFan } from './ScreenFan'

// Muted tones for placeholder covers until real thumbnails are added.
const tones = ['#1f2a2e', '#3b3a36', '#006cff', '#2e3a4f', '#4a3b4f', '#2f4a3f']

/**
 * Project thumbnail: the `cover` image, else three app screens on the project tint,
 * else a quiet placeholder tile.
 */
export function CaseCover({ study, index = 0 }: { study: CaseStudyMeta; index?: number }) {
  if (study.cover) {
    return (
      <img
        src={study.cover}
        alt=""
        loading="lazy"
        draggable={false}
        className="size-full object-cover"
      />
    )
  }
  if (study.screens?.length) {
    return <ScreenFan screens={study.screens} tint={study.tint} />
  }
  return (
    <div
      aria-hidden="true"
      className="flex size-full flex-col items-center justify-center p-6 text-center text-white"
      style={{ backgroundColor: tones[index % tones.length] }}
    >
      <span className="text-[11px] tracking-[0.18em] text-white/60 uppercase">{study.company}</span>
      <span className="mt-2 max-w-[80%] text-lg leading-snug font-semibold">{study.title}</span>
    </div>
  )
}
