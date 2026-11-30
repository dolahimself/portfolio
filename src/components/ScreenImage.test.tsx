import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ScreenImage } from './ScreenImage'

describe('ScreenImage', () => {
  it('falls back to the original image when the local copy is missing', () => {
    render(
      <ScreenImage
        screen={{
          src: '/screens/x/1.webp',
          remote: 'https://example.com/1.webp',
          alt: 'Home screen',
        }}
      />,
    )
    const img = screen.getByRole('img', { name: 'Home screen' })
    expect(img).toHaveAttribute('src', '/screens/x/1.webp')
    fireEvent.error(img)
    expect(img).toHaveAttribute('src', 'https://example.com/1.webp')
  })
})
