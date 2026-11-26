import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { caseStudies } from './lib/case-studies'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

describe('home', () => {
  it('shows the name, tagline and statement', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Dola Popoola')
    expect(screen.getByText(/UX design engineer based in Ontario/i)).toBeInTheDocument()
  })

  it('has the Work, About, Resume, Contact nav in that order', () => {
    renderAt('/')
    const nav = screen.getAllByRole('navigation', { name: 'Primary' })[0]!
    const labels = within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent)
    expect(labels).toEqual(['Work', 'About', 'Resume', 'Contact'])
  })

  it('has Behance, X, LinkedIn and Instagram in the footer', () => {
    renderAt('/')
    const footer = screen.getByRole('contentinfo')
    for (const name of ['Behance', 'X (Twitter)', 'LinkedIn', 'Instagram']) {
      expect(within(footer).getByRole('link', { name })).toBeInTheDocument()
    }
  })
})

describe('work filters', () => {
  it('offers Show All, AI, Design, Research, Engineering, Mobile', () => {
    renderAt('/work')
    const group = screen.getByRole('group', { name: 'Filter projects' })
    const labels = within(group)
      .getAllByRole('button')
      .map((b) => b.textContent)
    expect(labels).toEqual(['Show All', 'AI', 'Design', 'Research', 'Engineering', 'Mobile'])
  })

  it('filters projects by track', async () => {
    renderAt('/work')
    const user = userEvent.setup()
    const button = screen.getByRole('button', { name: 'Engineering' })
    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    const expected = caseStudies.filter((s) => s.tracks.includes('engineering')).length
    expect(screen.getAllByRole('article')).toHaveLength(expected)
  })
})

describe('pages', () => {
  it('renders a case study with its summary box', () => {
    const study = caseStudies[0]!
    renderAt(`/work/${study.slug}`)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(study.title)
    expect(screen.getByText('Role')).toBeInTheDocument()
  })

  it('renders the contact page', () => {
    renderAt('/contact')
    expect(screen.getByRole('heading', { level: 1, name: 'Contact' })).toBeInTheDocument()
  })

  it('shows a not-found page for unknown routes', () => {
    renderAt('/nope')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})

describe('canvas', () => {
  it('puts every project on the canvas as a link', async () => {
    renderAt('/canvas')
    const canvas = await screen.findByRole('region', { name: 'Project canvas' })
    for (const study of caseStudies) {
      expect(
        within(canvas).getByRole('link', { name: `${study.title}, ${study.company}` }),
      ).toHaveAttribute('href', `/work/${study.slug}`)
    }
  })

  it('zooms with the controls and the keyboard', async () => {
    renderAt('/canvas')
    const user = userEvent.setup()
    const level = await screen.findByLabelText('Zoom level')
    expect(level).toHaveTextContent('100%')
    await user.click(screen.getByRole('button', { name: 'Zoom in' }))
    expect(level).toHaveTextContent('120%')
    await user.click(screen.getByRole('button', { name: 'Zoom out' }))
    expect(level).toHaveTextContent('100%')
    screen.getByRole('region', { name: 'Project canvas' }).focus()
    await user.keyboard('-')
    expect(level).toHaveTextContent('83%')
  })
})
