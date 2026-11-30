import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { experience } from '../content/experience'
import { WorkHistory } from './WorkHistory'

describe('WorkHistory', () => {
  it('shows every company with its role and period', () => {
    render(
      <MemoryRouter>
        <WorkHistory />
      </MemoryRouter>,
    )
    for (const job of experience) {
      expect(screen.getByText(job.company)).toBeInTheDocument()
      expect(screen.getAllByText(job.role).length).toBeGreaterThan(0)
    }
  })

  it('links companies to their project pages', () => {
    render(
      <MemoryRouter>
        <WorkHistory />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'See my work at OmniRetail' })).toHaveAttribute(
      'href',
      '/work/omnipay',
    )
  })
})
