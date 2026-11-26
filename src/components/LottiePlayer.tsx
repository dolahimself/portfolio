import type { AnimationItem } from 'lottie-web'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

// The player (~50 KB gzipped) is loaded on demand so it never blocks the first paint.
const loadLottie = () => import('lottie-web/build/player/lottie_light').then((m) => m.default)

/** How long to wait for the player before showing the static fallback instead. */
const FALLBACK_AFTER_MS = 400

interface LottiePlayerProps {
  animationData: object
  loop?: boolean
  /** Change this value to replay the animation from the start (e.g. the current pathname). */
  playKey?: string
  /** Static version shown if the player is slow to load (e.g. the plain SVG logo). */
  fallback?: ReactNode
  className?: string
}

/**
 * Minimal Lottie player (SVG renderer, light build).
 * - Plays on mount and whenever `playKey` changes.
 * - If the player takes longer than 400ms to load, the static `fallback` shows instead and the
 *   animation takes over silently (on its last frame), playing from the next `playKey` change.
 * - With reduced motion: one-shot animations jump to their last frame; loops stay still.
 */
export function LottiePlayer({
  animationData,
  loop = false,
  playKey,
  fallback = null,
  className = '',
}: LottiePlayerProps) {
  const container = useRef<HTMLDivElement>(null)
  const anim = useRef<AnimationItem | null>(null)
  const [status, setStatus] = useState<'loading' | 'fallback' | 'ready'>('loading')
  const statusRef = useRef(status)
  useEffect(() => {
    statusRef.current = status
  }, [status])

  useEffect(() => {
    let cancelled = false
    let item: AnimationItem | null = null
    const timer = setTimeout(() => {
      if (statusRef.current === 'loading') setStatus('fallback')
    }, FALLBACK_AFTER_MS)

    loadLottie()
      .then((lottie) => {
        if (cancelled || !container.current) return
        item = lottie.loadAnimation({
          container: container.current,
          renderer: 'svg',
          loop,
          autoplay: false,
          animationData,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
        })
        anim.current = item
        const late = statusRef.current === 'fallback'
        if (prefersReducedMotion() || late) item.goToAndStop(loop ? 0 : item.totalFrames - 1, true)
        else item.goToAndPlay(0, true)
        if (late && loop && !prefersReducedMotion()) item.play()
        setStatus('ready')
      })
      .catch(() => setStatus('fallback'))

    return () => {
      cancelled = true
      clearTimeout(timer)
      item?.destroy()
      anim.current = null
    }
  }, [animationData, loop])

  // Replay when playKey changes (skips the very first render; mount already handled it).
  const firstKey = useRef(playKey)
  useEffect(() => {
    if (playKey === firstKey.current) return
    firstKey.current = playKey
    const item = anim.current
    if (!item) return
    if (prefersReducedMotion()) item.goToAndStop(loop ? 0 : item.totalFrames - 1, true)
    else item.goToAndPlay(0, true)
  }, [playKey, loop])

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div ref={container} className={`size-full ${status === 'ready' ? '' : 'invisible'}`} />
      {status === 'fallback' && <div className="absolute inset-0">{fallback}</div>}
    </div>
  )
}
