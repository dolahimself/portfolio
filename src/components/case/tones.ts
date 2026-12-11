/** Soft tint + ink pairs shared by the case-study blocks. */
export const tones = [
  { bg: 'bg-[#fff4d6]', fg: 'text-[#8a5a00]' },
  { bg: 'bg-[#e6f0ff]', fg: 'text-[#0b57c2]' },
  { bg: 'bg-[#e7f4e2]', fg: 'text-[#2f6b2a]' },
  { bg: 'bg-[#efe8fb]', fg: 'text-[#5b3d99]' },
  { bg: 'bg-[#fde8e2]', fg: 'text-[#9a3b22]' },
] as const

/** The tone for the i-th item, cycling through the palette. */
export function toneAt(i: number) {
  return tones[i % tones.length] ?? tones[0]
}
