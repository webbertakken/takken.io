import type { SiteVocabulary } from 'reflex-site/page'

/** The words that Webber's own tools say when a dive cannot be converted. */
const dives = [
  { words: 'Unable to parse FIT file', owner: 'user' },
  { words: 'Integrity check failed', owner: 'user' },
  { words: 'No session data available', owner: 'product' },
  { words: 'Unsupported sport [sport]', owner: 'product' },
] as const

/** React says a number instead of a sentence on a built site: https://react.dev/errors */
const react = [
  {
    words: 'Minified React error #418',
    owner: 'product',
    repair: 'a page that is drawn again',
    means: 'The page that was built is not what the browser draws, so it is drawn again.',
  },
  {
    words: 'Minified React error #423',
    owner: 'product',
    repair: 'a page that is drawn again',
    means: 'Drawing the page in the browser failed at first, so all of it is drawn again.',
  },
  {
    words: 'Minified React error #185',
    owner: 'product',
    means: 'A part of the page keeps changing itself, over and over.',
  },
  {
    words: 'Minified React error #130',
    owner: 'product',
    means: 'A part of the page is not there.',
  },
  {
    words: 'Minified React error #300',
    owner: 'product',
    repair: 'hooks that come and go',
    means: 'A part of the page runs fewer hooks than the time before.',
  },
  {
    words: 'Minified React error #310',
    owner: 'product',
    repair: 'hooks that come and go',
    means: 'A part of the page runs more hooks than the time before.',
  },
] as const

/** Docusaurus loads a page in pieces, and an older release takes its pieces along when it goes. */
const pieces = [
  {
    words: 'Loading chunk [number] failed',
    owner: 'product',
    repair: 'a piece of a page that is gone',
    means: 'A piece of a page did not load.',
  },
  {
    words: 'Loading CSS chunk [number] failed',
    owner: 'product',
    repair: 'a piece of a page that is gone',
    means: 'The looks of a page did not load.',
  },
] as const

/** Chrome, Firefox and Safari each say it in their own way. */
const browsers = [
  { words: "Cannot read properties of undefined (reading '[name]')", owner: 'product' },
  { words: "Cannot read properties of null (reading '[name]')", owner: 'product' },
  { words: '[name] is undefined', owner: 'product' },
  { words: '[name] is null', owner: 'product' },
  { words: "undefined is not an object (evaluating '[code]')", owner: 'product' },
  { words: "null is not an object (evaluating '[code]')", owner: 'product' },
  { words: '[name] is not a function', owner: 'product' },
  { words: '[name] is not defined', owner: 'product' },
  { words: "Can't find variable: [name]", owner: 'product' },
  { words: 'Maximum call stack size exceeded', owner: 'product' },
  { words: 'too much recursion', owner: 'product' },
  { words: 'The quota has been exceeded', owner: 'user' },
  { words: 'Failed to fetch', owner: 'user' },
  { words: 'NetworkError when attempting to fetch resource', owner: 'user' },
  { words: 'Load failed', owner: 'user' },
] as const

/** All that this site may tell. Nothing else ever leaves a page, and no word of a visitor does. */
export const vocabulary = {
  users: 'visitors',
  events: {
    tool: {
      used: [
        'comma-separator',
        'garmin-to-ssi-dive-log-helper',
        'pull-requests-to-release-text',
        'suunto-to-ssi-dive-log-helper',
        'tasmota-helper',
        'text-analyser',
      ],
    },
    product: { opened: ['minis', 'docs', 'gameci', 'citymap'] },
    post: {
      read: [
        'a-modern-terminal-for-windows',
        'building-an-energy-efficient-server',
        'choosing-the-right-stack',
        'cleaning-a-cpu',
        'incremental-contextual-pipelines',
        'instruction-sets',
        'seamless-windows-linux-development',
        'surfacing-ambiguities-and-hidden-assumptions',
        'sweet-transition',
        'the-making-of-a-model-in-simple-words',
      ],
    },
  },
  steps: [
    '/',
    '/blog',
    '/blog/a-modern-terminal-for-windows',
    '/blog/building-an-energy-efficient-server',
    '/blog/choosing-the-right-stack',
    '/blog/cleaning-a-cpu',
    '/blog/incremental-contextual-pipelines',
    '/blog/instruction-sets',
    '/blog/seamless-windows-linux-development',
    '/blog/surfacing-ambiguities-and-hidden-assumptions',
    '/blog/sweet-transition',
    '/blog/the-making-of-a-model-in-simple-words',
    '/gists',
    '/mindset',
    '/notes',
    '/notes/applied-psychology',
    '/notes/blender',
    '/notes/go',
    '/notes/gopro',
    '/notes/home-assistant',
    '/notes/javascript',
    '/notes/poems',
    '/notes/rust',
    '/notes/streamer',
    '/notes/unraid',
    '/notes/unreal-engine',
    '/notes/version-control',
    '/notes/visuals',
    '/privacy',
    '/search',
    '/tools',
    '/tools/comma-separator',
    '/tools/garmin-to-ssi-dive-log-helper',
    '/tools/pull-requests-to-release-text',
    '/tools/suunto-to-ssi-dive-log-helper',
    '/tools/tasmota-helper',
    '/tools/text-analyser',
  ],
  platforms: ['chrome', 'edge', 'firefox', 'safari'],
  sentences: [...dives, ...react, ...pieces, ...browsers],
} as const satisfies SiteVocabulary

type Words = (typeof vocabulary)['events']
export type Tool = Words['tool']['used'][number]
export type Post = Words['post']['read'][number]
export type Product = Words['product']['opened'][number]

const lastOf = (path: string): string => path.split('/').filter(Boolean).at(-1) ?? ''

/** The tool at this path, if there is one that is counted. */
export const toolOf = (path: string): Tool | undefined =>
  vocabulary.events.tool.used.find((tool) => tool === lastOf(path))

/** The post at this path, if it is counted. */
export const postOf = (path: string): Post | undefined =>
  vocabulary.events.post.read.find((post) => post === lastOf(path))
