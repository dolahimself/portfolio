import { useLocation } from 'react-router'
import wordmark from '../assets/lottie/dola-wordmark.json'
import { Logo } from './Logo'
import { LottiePlayer } from './LottiePlayer'

/** The header wordmark. Draws itself in (≈0.9s) on first load and every time a new page loads. */
export function AnimatedLogo({ className = '' }: { className?: string }) {
  const { pathname } = useLocation()
  return (
    <LottiePlayer
      animationData={wordmark}
      playKey={pathname}
      fallback={<Logo className="size-full" />}
      className={className}
    />
  )
}
