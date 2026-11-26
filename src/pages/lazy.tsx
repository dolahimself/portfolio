import { lazy, Suspense } from 'react'
import { PageLoader } from '../components/Loader'

// Heavier, less-visited pages load on demand and show the logo loader meanwhile.
const CanvasPage = lazy(() => import('./Canvas').then((m) => ({ default: m.CanvasPage })))
const MusicPage = lazy(() => import('./Music').then((m) => ({ default: m.Music })))

export function LazyCanvas() {
  return (
    <Suspense fallback={<PageLoader />}>
      <CanvasPage />
    </Suspense>
  )
}

export function LazyMusic() {
  return (
    <Suspense fallback={<PageLoader />}>
      <MusicPage />
    </Suspense>
  )
}
