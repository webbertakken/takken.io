export type Entry = { readonly title: string; readonly href: string; readonly note: string }
export type Chapter = { readonly title: string; readonly entries: ReadonlyArray<Entry> }

export const chapters: ReadonlyArray<Chapter> = [
  {
    title: 'Things I made',
    entries: [
      { title: 'Minis.gg', href: 'https://minis.gg', note: 'games with friends' },
      { title: 'docs.nu', href: 'https://docs.nu', note: 'docs and diagrams' },
      { title: 'GameCI', href: 'https://game.ci', note: 'open source builds' },
      {
        title: 'citymap',
        href: 'https://webbertakken.github.io/citymap/',
        note: 'your code as a city',
      },
      { title: 'Tools', href: '/tools', note: 'small online helpers' },
    ],
  },
  {
    title: 'Things I wrote',
    entries: [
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
    ],
  },
  {
    title: 'Things I drew',
    entries: [
      {
        title: 'Iceberg of disconnect',
        href: '/notes/visuals#iceberg-of-disconnect',
        note: 'a sketch',
      },
    ],
  },
  {
    title: 'Things I learned',
    entries: [
      { title: 'Notes', href: '/notes/introduction', note: 'a living reference' },
      { title: 'Mindset', href: '/mindset', note: 'concepts for growing' },
    ],
  },
]
