export interface MusicPick {
  /** Artiste name, song title or album title. */
  title: string
  /** For songs and albums: who made it. */
  by?: string
  /** Optional one-liner on why it made the list. */
  note?: string
  /** Optional link to listen (Spotify, Apple Music, YouTube…). The whole row opens it. */
  link?: string
  /** Optional square cover image in /public, e.g. '/music/asake.jpg'. */
  cover?: string
}

const spotifyArtist = (id: string) => `https://open.spotify.com/artist/${id}`

export type MusicTab = 'artistes' | 'songs' | 'albums'

export const musicTabs: { id: MusicTab; label: string }[] = [
  { id: 'artistes', label: 'Artistes' },
  { id: 'songs', label: 'Songs' },
  { id: 'albums', label: 'Albums' },
]

export const musicPage = {
  title: 'All-time top 10',
  intro:
    'When I want to detach from the world, this is where you will find me. My all-time favourite artistes, songs and albums.',
  /** Optional playlist link shown at the top. TODO: paste yours, or leave undefined to hide. */
  playlist: undefined as string | undefined,
}

/** Up to 10 per tab, in the order shown. A tab with no entries shows a "coming soon" note. */
export const topTen: Record<MusicTab, MusicPick[]> = {
  artistes: [
    { title: 'J. Cole', link: spotifyArtist('6l3HvQ5sa6mXTsMTB19rO5') },
    { title: 'Asake', link: spotifyArtist('3a1tBryiczPAZpgoZN9Rzg') },
    { title: 'Them & I', link: spotifyArtist('7FGAlyRveFmDqEaAwqEzIT') },
    { title: 'Kellan Christopher Cragg', link: spotifyArtist('31ukhOt5qC5evJZZgopJuq') },
    { title: 'Seyi Vibez', link: spotifyArtist('4zmZ8lVLzGc84S4v2B1rLx') },
    { title: 'Llona', link: spotifyArtist('3hz0ZIs5SlEnlK0ML7FmNc') },
    { title: 'Black Sherif', link: spotifyArtist('2LiqbH7OhqP0yuaG8VL1wJ') },
    { title: 'Omah Lay', link: spotifyArtist('5yOvAmpIR7hVxiS6Ls5DPO') },
    { title: 'Jorja Smith', link: spotifyArtist('1CoZyIx7UvdxT5c8UkMzHd') },
    { title: 'The Lumineers', link: spotifyArtist('16oZKvXb6WkQlVAjwo2Wbg') },
  ],
  // TODO: add your top 10 songs, e.g. { title: 'Love Yourz', by: 'J. Cole' }
  songs: [],
  // TODO: add your top 10 albums, e.g. { title: 'Work of Art', by: 'Asake' }
  albums: [],
}

/** One extra pick per tab, shown after the top 10 as a bonus. Leave a tab out to show none. */
export const bonus: Partial<Record<MusicTab, MusicPick>> = {
  artistes: { title: 'Lawrence Oyor', link: spotifyArtist('5VjrwmzHaE5YI54qdzIoiI') },
}
