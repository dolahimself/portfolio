import loaderAnimation from '../assets/lottie/dola-loader.json'
import { Logo } from './Logo'
import { LottiePlayer } from './LottiePlayer'

/** Static stand-in while the player loads: the favicon (white D on a blue tile). */
function StaticTile() {
  return (
    <span className="grid size-full place-items-center rounded-[22%] bg-accent text-white">
      <Logo variant="monogram" className="h-1/2 w-auto" />
    </span>
  )
}

/** Looping logo loader (the favicon D drawing itself). Use while anything is loading. */
export function Loader({
  label = 'Loading',
  className = 'size-16',
}: {
  label?: string
  className?: string
}) {
  return (
    <output className="inline-flex flex-col items-center">
      <LottiePlayer
        animationData={loaderAnimation}
        loop
        fallback={<StaticTile />}
        className={className}
      />
      <span className="sr-only">{label}…</span>
    </output>
  )
}

/** Full-area loader for page transitions (Suspense fallback). */
export function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center">
      <Loader label="Loading page" />
    </div>
  )
}
