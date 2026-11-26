import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { experience } from '../content/experience'
import { WorkHistory } from './WorkHistory'

describe('WorkHistory', () => {
  it('shows every company from the résumé with its role', () => {
    render(<WorkHistory />)
    const section = screen.getByRole('region', { name: /where i’ve worked/i })
    const items = within(section).getAllByRole('listitem')
    expect(items).toHaveLength(experience.length)
    for (const job of experience) {
      expect(within(section).getByText(job.company)).toBeInTheDocument()
    }
    expect(within(section).getByRole('link', { name: /OmniRetail/ })).toHaveAttribute(
      'href',
      'https://omniretail.africa',
    )
  })
})
