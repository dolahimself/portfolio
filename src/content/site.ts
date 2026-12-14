/** Single source of truth for identity, links and calls to action. */
export const site = {
  name: 'Dola Popoola',
  shortName: 'Dola',
  role: 'UX Design Engineer',
  /** Blue uppercase line under the name. */
  tagline: 'UX design engineer based in Ontario, Canada',
  location: 'Ontario, Canada',
  credential: 'MSc UX Design, Wilfrid Laurier University',
  statement:
    'I design, and I code. I love the space where curious designers and bold engineers work toward the same goal. I connect research, design and engineering to turn what we learn from people into products they enjoy using. Away from work, you’ll usually find me with new music on, a sketchbook open, or planning my next trip.',
  availability: 'Open to UX research, UX design and design engineering roles',
  /** Shown under the statement, like client logos. TODO: swap for SVG logos in /public/logos. */
  experience: [], // ['OmniRetail', 'Wilfrid Laurier University'],
  /** Square photo shown in the hero circle. */
  portrait: '/portrait.webp' as string | undefined,
  // Drop the résumé PDF into /public with this name.
  resumeUrl: '/resume.pdf',
  email: 'ddpopoola97@gmail.com',
  github: 'https://github.com/dolahimself',
  socials: {
    behance: 'https://www.behance.net/x1xcurate',
    x: 'https://x.com/x1xcurate',
    linkedin: 'https://www.linkedin.com/in/dola-design/',
    instagram: 'https://www.instagram.com/97calogero/',
  },
}
