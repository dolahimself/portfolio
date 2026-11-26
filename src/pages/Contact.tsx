import { SocialIcons } from '../components/SocialIcons'
import { site } from '../content/site'

export function Contact() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8">
      <title>{`Contact · ${site.name}`}</title>
      <h1 className="text-4xl font-bold tracking-[-0.02em]">Contact</h1>
      <p className="mt-3 text-xs font-bold tracking-[0.14em] text-accent uppercase">
        {site.availability}
      </p>
      <p className="mt-8 max-w-xl text-lg italic">
        Hiring, collaborating, or just curious about how I work? I'd love to hear from you.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="mt-10 inline-block text-2xl font-semibold text-ink underline decoration-accent underline-offset-8 hover:text-accent sm:text-3xl"
      >
        {site.email}
      </a>
      <div className="mt-10 flex flex-wrap items-center gap-8 text-ink">
        <SocialIcons />
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="text-sm hover:text-accent"
        >
          Résumé (PDF) ↗
        </a>
      </div>
    </div>
  )
}
