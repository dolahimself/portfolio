import { site } from '../content/site'
import { SocialIcons } from './SocialIcons'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-6 text-xs sm:flex-row sm:justify-center sm:gap-8 md:px-8">
        <SocialIcons />
        <p>
          Copyright © {YEAR} {site.name}
        </p>
        <a href="#top" className="transition-colors hover:text-accent-light sm:ml-auto">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
