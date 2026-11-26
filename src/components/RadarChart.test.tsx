import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { wrapLabel } from '../lib/wrap-label'
import { RadarChart } from './RadarChart'

const axes = [
  { label: 'Figma', level: 5 },
  { label: 'Miro', level: 4 },
  { label: 'Google Suite', level: 3 },
  { label: 'Amplitude', level: 2 },
  { label: 'Adobe Suite', level: 9 },
]

describe('RadarChart', () => {
  it('describes every axis and value for screen readers, clamping to the scale', () => {
    render(<RadarChart title="Design" axes={axes} scale={5} />)
    const chart = screen.getByRole('img', { name: /Design skills chart/ })
    expect(chart).toHaveAccessibleDescription(
      'Figma 5 of 5, Miro 4 of 5, Google Suite 3 of 5, Amplitude 2 of 5, Adobe Suite 5 of 5',
    )
  })

  it('draws one ring per scale step and one dot per axis', () => {
    const { container } = render(<RadarChart title="Design" axes={axes} scale={5} />)
    expect(container.querySelectorAll('.radar-shape circle')).toHaveLength(5)
    // 5 rings + 1 value polygon
    expect(container.querySelectorAll('polygon')).toHaveLength(6)
  })

  it('renders nothing with fewer than three axes', () => {
    const { container } = render(<RadarChart title="X" axes={axes.slice(0, 2)} />)
    expect(container.querySelector('svg')).toBeNull()
  })

  it('wraps long labels and honours explicit line breaks', () => {
    expect(wrapLabel('AI-assisted workflows')).toEqual(['AI-assisted', 'workflows'])
    expect(wrapLabel('Figma')).toEqual(['Figma'])
    expect(wrapLabel('Go/Rust\nPython')).toEqual(['Go/Rust', 'Python'])
    expect(wrapLabel('Go/Rust/Python')).toEqual(['Go/Rust/', 'Python'])
    expect(wrapLabel('Git/CI-CD')).toEqual(['Git/CI-CD'])
  })
})
