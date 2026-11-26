import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// jsdom doesn't implement scrolling; React Router's ScrollRestoration calls it.
vi.spyOn(window, 'scrollTo').mockImplementation(() => {})

afterEach(() => cleanup())
