import type { Product } from '../../domain/visits/vocabulary'

/** A picture of an entry, stored in `static`, at one and two times its shown size. */
export type Picture = {
  readonly src: string
  readonly srcSet: string
  readonly width: number
  readonly height: number
}

/** One line in the home page's table of contents. */
export type ContentsEntry = {
  readonly title: string
  readonly href: string
  /** A few words on what it is, or its date. */
  readonly note?: string
  /** Shows the entry as a picture instead of a line. */
  readonly picture?: Picture
  readonly external?: boolean
  /** The product that it leads to, by which it is counted. */
  readonly product?: Product
}

export type Chapter = {
  readonly title: string
  readonly entries: ReadonlyArray<ContentsEntry>
}

/** The latest blog posts, newest first. Update when a post is published. */
const latestPosts: ReadonlyArray<ContentsEntry> = [
  {
    title: 'Instruction sets',
    href: '/blog/instruction-sets',
    note: 'Aug 2026',
  },
  {
    title: 'The making of a model',
    href: '/blog/the-making-of-a-model-in-simple-words',
    note: 'Apr 2026',
  },
  {
    title: 'Surfacing ambiguities',
    href: '/blog/surfacing-ambiguities-and-hidden-assumptions',
    note: 'Apr 2026',
  },
]

export const chapters: ReadonlyArray<Chapter> = [
  {
    title: 'Things I made',
    entries: [
      {
        title: 'Minis.gg',
        href: 'https://minis.gg',
        note: 'play with friends',
        external: true,
        product: 'minis',
      },
      {
        title: 'docs.nu',
        href: 'https://docs.nu',
        note: 'write and draw together',
        external: true,
        product: 'docs',
      },
      {
        title: 'GameCI',
        href: 'https://game.ci',
        note: 'open source game builds',
        external: true,
        product: 'gameci',
      },
      {
        title: 'citymap',
        href: 'https://webbertakken.github.io/citymap/',
        note: 'see code as a city',
        external: true,
        product: 'citymap',
      },
      { title: 'Tools', href: '/tools', note: 'small online helpers' },
    ],
  },
  {
    title: 'Things I drew',
    entries: [
      {
        title: 'Iceberg of disconnect',
        href: '/notes/visuals#iceberg-of-disconnect',
        picture: {
          src: '/images/home/iceberg-240.webp',
          srcSet: '/images/home/iceberg-240.webp 1x, /images/home/iceberg-480.webp 2x',
          width: 240,
          height: 300,
        },
      },
    ],
  },
  { title: 'Things I wrote', entries: latestPosts },
  {
    title: 'Things I learned',
    entries: [
      { title: 'Notes', href: '/notes/introduction', note: 'a living reference' },
      { title: 'Mindset', href: '/mindset', note: 'concepts for growing' },
    ],
  },
]
