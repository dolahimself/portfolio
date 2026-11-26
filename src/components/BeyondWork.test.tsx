import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { topTen } from '../content/music'
import { routes } from '../routes'

const renderAt = (path: string) =>
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

describe('Beyond Work', () => {
  it('shows Music, Drawing and Traveling under a centred heading on the About page', () => {
    renderAt('/about')
    const section = screen.getByRole('region', { name: 'Beyond Work' })
    const titles = within(section)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(titles).toEqual(['Music', 'Drawing', 'Traveling'])
    expect(within(section).getByRole('link', { name: /top 10/i })).toHaveAttribute('href', '/music')
  })
})

describe('Music page', () => {
  it('shows the artistes list first', async () => {
    renderAt('/music')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'All-time top 10' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Artistes' })).toHaveAttribute('aria-selected', 'true')
    const items = within(screen.getByRole('list', { name: 'Top 10 artistes' })).getAllByRole(
      'listitem',
    )
    expect(items).toHaveLength(Math.min(topTen.artistes.length, 10))
    expect(items[0]).toHaveTextContent(topTen.artistes[0]!.title)
  })

  it('links artistes to Spotify in a new tab', async () => {
    renderAt('/music')
    const link = await screen.findByRole('link', { name: /^J\. Cole/ })
    expect(link).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/open\.spotify\.com\/artist\//),
    )
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('switches between artistes, songs and albums by click, keys and URL', async () => {
    renderAt('/music')
    const user = userEvent.setup()
    await user.click(await screen.findByRole('tab', { name: 'Songs' }))
    expect(screen.getByRole('tab', { name: 'Songs' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Songs')
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Albums' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Albums')
  })

  it('opens a specific list from ?tab=', async () => {
    renderAt('/music?tab=albums')
    expect(await screen.findByRole('tab', { name: 'Albums' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })
})
