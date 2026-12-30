import { SiteVocabulary } from '@webbertakken/reflex/page'
import { senders } from './cameFrom'

/** The words that Webber's own tools say when a dive cannot be converted. */
const dives = [
  { words: 'Unable to parse FIT file', owner: 'user' },
  { words: 'Integrity check failed', owner: 'user' },
  { words: 'No session data available', owner: 'project' },
  { words: 'Unsupported sport [sport]', owner: 'project' },
] as const

/** What visitors take along from this site. That a page was opened is told by itself. */
const events = {
  arrival: { from: senders },
  tool: {
    given: ['garmin-to-ssi-dive-log-helper', 'suunto-to-ssi-dive-log-helper'],
    refused: ['garmin-to-ssi-dive-log-helper', 'suunto-to-ssi-dive-log-helper'],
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
} as const

/** Where an error can happen. Each tool and each post is a step, and so is each folder of notes. */
const steps = [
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
] as const

/**
 * All that this site may tell, with these pages. Nothing else ever leaves a page, and no word of a
 * visitor does.
 */
export const vocabularyOf = (pages: readonly string[]) =>
  SiteVocabulary.of({ pages, events, steps, sentences: dives })

type Words = typeof events
export type Tool = Words['tool']['used'][number]
/** A tool that takes a file of dives. */
export type DiveTool = Words['tool']['given'][number]
export type Post = Words['post']['read'][number]
export type Product = Words['product']['opened'][number]

const lastOf = (path: string): string => path.split('/').filter(Boolean).at(-1) ?? ''

/** The tool at this path, if there is one that is counted. */
export const toolOf = (path: string): Tool | undefined =>
  events.tool.used.find((tool) => tool === lastOf(path))

/** The post at this path, if it is counted. */
export const postOf = (path: string): Post | undefined =>
  events.post.read.find((post) => post === lastOf(path))
