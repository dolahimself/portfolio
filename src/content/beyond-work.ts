export interface BeyondWorkItem {
  title: string
  text: string
  /** Optional link shown after the text, like Ryan's "Check out some of my work." */
  link?: { label: string; href: string }
}

/** "Beyond Work" section on the About page. Edit freely. */
export const beyondWork: BeyondWorkItem[] = [
  {
    title: 'Music',
    text: 'Before I became an adult, I would always fantasize about being a music performer. When I want to detach from the world, you can find me listening to some new music.',
    link: { label: 'To put you on, here’s my all-time top 10.', href: '/music' },
  },
  {
    title: 'Drawing',
    text: 'I discovered my love for drawing in high school, where I made exact copies of every diagram in my biology and technical drawing textbooks, and ended up drawing them for more than half of my class too. I write code for a living now, but drawing is what taught me to see the beauty in design.',
  },
  {
    title: 'Traveling',
    text: 'From an early age, I loved experiencing ways of life outside my own. Living in Lagos, Nigeria, a city that never slows down, showed me how many different lives can share the same streets. Traveling is how I keep learning from them.',
  },
]
