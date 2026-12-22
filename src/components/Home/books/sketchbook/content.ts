export type Entry = { readonly title: string; readonly href: string; readonly note: string }

export const made: ReadonlyArray<Entry> = [
  { title: 'Minis.gg', href: 'https://minis.gg', note: 'play with friends' },
  { title: 'docs.nu', href: 'https://docs.nu', note: 'write and draw together' },
  { title: 'GameCI', href: 'https://game.ci', note: 'open source game builds' },
  {
    title: 'citymap',
    href: 'https://webbertakken.github.io/citymap/',
    note: 'see code as a city',
  },
  { title: 'Tools', href: '/tools', note: 'small online helpers' },
]

export const wrote: ReadonlyArray<Entry> = [
  { title: 'Instruction sets', href: '/blog/instruction-sets', note: 'Aug 2026' },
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

export const learned: ReadonlyArray<Entry> = [
  { title: 'Notes', href: '/notes/introduction', note: 'a living reference' },
  { title: 'Mindset', href: '/mindset', note: 'concepts for growing' },
]
