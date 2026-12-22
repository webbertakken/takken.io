export type Entry = {
  readonly title: string
  readonly href: string
  readonly text: string
}

export type Chapter = {
  readonly id: 'made' | 'wrote' | 'drew' | 'learned'
  readonly tab: string
  readonly title: string
  readonly intro: string
  readonly entries: ReadonlyArray<Entry>
}

export const chapters: ReadonlyArray<Chapter> = [
  {
    id: 'made',
    tab: 'Made',
    title: 'Things I made',
    intro: 'Some questions want to be built. Everything here is free to use.',
    entries: [
      {
        title: 'Minis.gg',
        href: 'https://minis.gg',
        text: 'Multiplayer minigames to play with friends, in your browser.',
      },
      {
        title: 'docs.nu',
        href: 'https://docs.nu',
        text: 'Documents, diagrams and whiteboards, made together in real time.',
      },
      {
        title: 'GameCI',
        href: 'https://game.ci',
        text: 'Open source builds and tests for Unity and other game engines.',
      },
      {
        title: 'citymap',
        href: 'https://webbertakken.github.io/citymap/',
        text: 'Your repository, laid out as a city.',
      },
      { title: 'Tools', href: '/tools', text: 'Small helpers, from dive logs to release notes.' },
    ],
  },
  {
    id: 'wrote',
    tab: 'Wrote',
    title: 'Things I wrote',
    intro: "Writing shows me what I haven't understood yet.",
    entries: [
      {
        title: 'Instruction sets',
        href: '/blog/instruction-sets',
        text: 'How to teach coding agents to follow a process.',
      },
      {
        title: 'The making of a model',
        href: '/blog/the-making-of-a-model-in-simple-words',
        text: 'How a large language model is made, in simple words.',
      },
      {
        title: 'Surfacing ambiguities',
        href: '/blog/surfacing-ambiguities-and-hidden-assumptions',
        text: 'How to catch what a coding agent silently assumes.',
      },
      { title: 'All posts', href: '/blog', text: 'From energy-efficient servers to terminals.' },
    ],
  },
  {
    id: 'drew',
    tab: 'Drew',
    title: 'Things I drew',
    intro: 'Some ideas fit in a single glance. I try to catch those in a picture.',
    entries: [
      {
        title: 'Iceberg of disconnect',
        href: '/notes/visuals#iceberg-of-disconnect',
        text: 'What sits below social burnout.',
      },
    ],
  },
  {
    id: 'learned',
    tab: 'Learned',
    title: 'Things I learned',
    intro: 'Kept for my future self, and for anyone who finds them useful.',
    entries: [
      {
        title: 'Notes',
        href: '/notes/introduction',
        text: 'A living reference, from Git and Rust to applied psychology.',
      },
      { title: 'Mindset', href: '/mindset', text: 'Concepts for growing, from ikigai to flow.' },
      { title: 'Gists', href: '/gists', text: 'Code snippets worth keeping.' },
    ],
  },
]
