export interface Experience {
  company: string
  role: string
  period: string
  /** Logo in public/logos. Leave out to show a monogram tile instead. */
  logo?: string
  /** Shown on the tile when there is no logo. */
  monogram?: string
  url?: string
  /** Inner padding in px, to balance icon-style logos against wordmarks (default 10). */
  inset?: number
  /** Project page for this job, e.g. /work/omnipay. Adds a "See the work" link under the tile. */
  work?: string
}

/** Where I've worked (from my résumé), most recent first. Shown as logo tiles on the About page. */
export const experience: Experience[] = [
  {
    company: 'OmniRetail',
    role: 'Lead Software Engineer, Mobile',
    period: '2022 – Present',
    logo: '/logos/omniretail.webp',
    url: 'https://omniretail.africa',
    work: '/work/omnipay',
  },
  {
    company: 'HumDov',
    role: 'Senior Software Engineer, Mobile (Contract)',
    period: '2024',
    logo: '/logos/humdov.svg',
    inset: 18,
    url: 'https://humdov.com',
    work: '/work/humdov',
  },
  {
    company: 'Sterling Bank',
    role: 'Senior Software Engineer, Mobile',
    period: '2020 – 2022',
    logo: '/logos/sterling.webp',
    inset: 14,
    url: 'https://sterling.ng',
    work: '/work/switch-by-sterling',
  },
  {
    company: 'New Visions LLC',
    role: 'Senior Software Developer (Contract)',
    period: '2020 – 2021',
    // TODO: add the New Visions logo to public/logos and set `logo`
    monogram: 'NV',
    work: '/work/new-visions-components',
  },
  {
    company: 'Pakam',
    role: 'Software Developer, Mobile',
    period: '2020',
    logo: '/logos/pakam.webp',
    url: 'https://pakam.ng',
    work: '/work/pakam',
  },
  {
    company: 'Sidmach Technologies',
    role: 'Intern Software Developer',
    period: '2019 – 2020',
    logo: '/logos/sidmach.webp',
    url: 'https://sidmach.com',
  },
]
