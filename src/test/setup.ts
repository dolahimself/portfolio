import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom doesn't implement scrolling; React Router's ScrollRestoration calls it.
vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

afterEach(() => cleanup())

// jsdom can't render Lottie's SVG; stub the player with a no-op animation.
vi.mock('lottie-web/build/player/lottie_light', () => ({
  default: {
    loadAnimation: () => ({
      totalFrames: 60,
      goToAndPlay: () => {},
      goToAndStop: () => {},
      destroy: () => {},
    }),
  },
}))
