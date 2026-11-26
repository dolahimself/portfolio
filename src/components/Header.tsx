import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { site } from '../content/site'
import { AnimatedLogo } from './AnimatedLogo'

const links = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Resume', href: site.resumeUrl },
  { label: 'Contact', to: '/contact' },
] as const

// Matches ryanbreaultux.com: 12px links with ~1.5px tracking, 20px apart.
const linkClass =
  'font-display text-xs uppercase tracking-[0.125em] text-ink transition-colors hover:text-accent'

function NavItems({ vertical = false }: { vertical?: boolean }) {
  return (
    <ul className={vertical ? 'flex flex-col gap-5 px-6 py-6' : 'flex items-center gap-5'}>
      {links.map((link) => (
        <li key={link.label}>
          {'to' in link ? (
            <NavLink
              to={link.to}
              className={({ isActive }) => `${linkClass} ${isActive ? 'text-accent' : ''}`}
            >
              {link.label}
            </NavLink>
          ) : (
            <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
              {link.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

/** True once the page has scrolled past the top, so the header can compact itself. */
function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

export function Header() {
  const { pathname } = useLocation()
  const scrolled = useScrolled()
  // The menu is open for the page it was opened on, so it closes itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  return (
    // Full-width bar like ryanbreaultux.com: logo 30px from the left, links 40px from the right,
    // 90px tall at the top of the page, compacting to 64px with a hairline once you scroll.
    <header
      className={`sticky top-0 z-40 bg-paper transition-shadow duration-300 ${
        scrolled || open ? 'shadow-[0_1px_0_var(--color-line)]' : ''
      }`}
    >
      <div
        className={`flex w-full items-center justify-between pr-6 pl-6 transition-[height] duration-300 md:pr-10 md:pl-[30px] ${
          scrolled ? 'h-16' : 'h-16 md:h-[90px]'
        }`}
      >
        <Link
          to="/"
          aria-label={`${site.name}, home`}
          className="text-accent transition-opacity hover:opacity-80"
        >
          <AnimatedLogo className="h-[30px] w-[97px]" />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <NavItems />
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-line md:hidden">
          <NavItems vertical />
        </nav>
      )}
    </header>
  )
}
