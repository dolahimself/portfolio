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
    'I design, and I code. I love the space where curious designers and bold engineers work toward the same goal. I connect research, design and engineering to turn what we learn from people into products they enjoy using.',
  availability: 'Open to UX research, UX design and design engineering roles',
  /** Shown under the statement, like client logos. TODO: swap for SVG logos in /public/logos. */
  experience: ['OmniRetail', 'Wilfrid Laurier University'],
  /** Put a square photo at public/portrait.jpg, then set this to '/portrait.jpg'. */
  portrait: undefined as string | undefined,
  // Drop the PDFs into /public with these names.
  resumeUrl: '/resume.pdf',
  cvUrl: '/cv.pdf',
  // TODO: replace the Behance, X and Instagram handles
  email: 'ddpopoola97@gmail.com',
  github: 'https://github.com/dolahimself',
  socials: {
    behance: 'https://www.behance.net/your-handle',
    x: 'https://x.com/your-handle',
    linkedin: 'https://www.linkedin.com/in/dola-popoola',
    instagram: 'https://www.instagram.com/your-handle',
  },
}
