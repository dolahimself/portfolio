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
    // TODO: write about drawing
    text: 'A few words about what you like to draw, what you draw with, and when you make time for it.',
  },
  {
    title: 'Traveling',
    // TODO: write about traveling
    text: 'A few words about the places you have been, what you look for in a trip, and where you want to go next.',
  },
]
