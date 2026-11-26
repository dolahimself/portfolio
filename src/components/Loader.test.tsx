import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Loader } from './Loader'

describe('Loader', () => {
  it('announces loading to screen readers', () => {
    render(<Loader label="Loading projects" />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading projects…')
  })
})
