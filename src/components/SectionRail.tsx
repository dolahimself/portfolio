import { useEffect, useState } from 'react'

interface RailItem {
  id: string
  number: string
  label: string
}

/**
 * Numbered section tabs fixed to the left edge of a case study (wide screens only).
 * Reads every <Section> on the page, highlights the one being read, and shows each
 * section's name on hover or keyboard focus. On very wide screens the current
 * section's name stays visible, because there is room beside the text.
 */
export function SectionRail({ watch }: { watch: string }) {
  const [items, setItems] = useState<RailItem[]>([])
  const [active, setActive] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-section-label]'))
    const found = els.map((el) => ({
      id: el.id,
      number: el.dataset.sectionNumber ?? '',
      label: el.dataset.sectionLabel ?? '',
    }))

    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current: string | null = null
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id
      }
      setActive(current)
      // Appear once the first section comes into view, so the rail never covers the page intro.
      const first = els[0]
      setVisible(first ? first.getBoundingClientRect().top < window.innerHeight * 0.85 : false)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    // Read the page after it has painted, then keep in step with scrolling.
    frame = requestAnimationFrame(() => {
      setItems(found)
      update()
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [watch])

  if (items.length < 2) return null

  return (
    <nav
      aria-label="Sections"
      className={`fixed top-1/2 left-0 z-30 hidden -translate-y-1/2 transition-opacity duration-300 motion-reduce:transition-none xl:block ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ol className="flex flex-col items-start">
        {items.map((item) => {
          const current = item.id === active
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-label={`${item.number} ${item.label}`}
                aria-current={current ? 'location' : undefined}
                className={`group flex h-11 items-center border-b border-white/10 text-white shadow-[2px_0_8px_rgba(0,0,0,0.12)] outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-inset ${
                  current ? 'bg-accent' : 'bg-[#141414] hover:bg-[#2a2a2a]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-12 shrink-0 text-center font-mono text-[13px]"
                >
                  {item.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`max-w-0 overflow-hidden text-[13px] font-semibold whitespace-nowrap transition-[max-width,padding] duration-200 group-hover:max-w-56 group-hover:pr-4 group-focus-visible:max-w-56 group-focus-visible:pr-4 motion-reduce:transition-none ${
                    current ? 'min-[1600px]:max-w-56 min-[1600px]:pr-4' : ''
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
