import { STRAIGHT } from './cameFrom'
import type { Tool } from './vocabulary'

type Event = readonly [category: string, action: string, type?: string]

type Name = {
  readonly events: readonly Event[]
  readonly name: string
  readonly means: string
  readonly more?: 'good' | 'bad'
}

type Group = {
  readonly name: string
  readonly means: string
  readonly holds: readonly string[]
  readonly inOrder?: boolean
}

/** The tools that turn a file into dives. */
const OF_DIVES: readonly Tool[] = ['garmin-to-ssi-dive-log-helper', 'suunto-to-ssi-dive-log-helper']

const each = (category: string, action: string, types: readonly string[]): Event[] =>
  types.map((type) => [category, action, type])

const LOOKED = 'Dive log helpers opened'
const GIVEN = 'Dive logs given'
const CONVERTED = 'Dive logs that became dives'
const SENT = 'Visits by source'
const USED = 'Tools used'
const READ = 'Posts read to the end'
const OPENED = 'Products opened from here'

const NAMES: readonly Name[] = [
  {
    events: [['arrival', 'from']],
    name: SENT,
    means: 'Somebody came here from this source.',
  },
  {
    events: [['arrival', 'from', STRAIGHT]],
    name: 'Direct',
    means:
      'Somebody typed the address, kept it, or came from an app or a site that does not say so.',
  },
  {
    events: [['tool', 'used']],
    name: USED,
    means: 'Somebody typed in a tool, or gave it a file that it could read.',
    more: 'good',
  },
  {
    events: OF_DIVES.map((tool) => ['visit', 'page', `/tools/${tool}/`]),
    name: LOOKED,
    means: 'A visit opened the page of a tool that turns the log of a dive into a dive.',
  },
  {
    events: each('tool', 'given', OF_DIVES),
    name: GIVEN,
    means: 'Somebody gave a tool one or more files of a dive.',
  },
  {
    events: each('tool', 'used', OF_DIVES),
    name: CONVERTED,
    means: 'A tool read such a file, and showed the code to scan.',
    more: 'good',
  },
  {
    events: [['tool', 'refused']],
    name: 'Dive logs that gave no dive',
    means: 'A tool could make nothing of the files that somebody gave it.',
    more: 'bad',
  },
  {
    events: [['post', 'read']],
    name: READ,
    means: 'Somebody read a post for a while, down to its end.',
    more: 'good',
  },
  {
    events: [['product', 'opened']],
    name: OPENED,
    means: 'Somebody went on from the home page to another product.',
    more: 'good',
  },
]

const GROUPS: readonly Group[] = [
  { name: 'Where people come from', means: 'What brought a visit?', holds: [SENT] },
  {
    name: 'From a dive log to a dive',
    means: 'Does it work for whoever gives a file?',
    holds: [LOOKED, GIVEN, CONVERTED],
    inOrder: true,
  },
  { name: 'Tools', means: 'Which tools do people use?', holds: [USED] },
  { name: 'Posts', means: 'Which posts are read to the end?', holds: [READ] },
  { name: 'Going on', means: 'Which products do they open from here?', holds: [OPENED] },
]

/** A page of this build, with the title that its visitors see. */
export type Titled = { readonly path: string; readonly title: string }

/** A home page has the name of the site, and that of a part the name of the part: Reflex knows both. */
const hasOwnName = ({ path }: Titled): boolean => path.split('/').filter(Boolean).length > 1

/** Where somebody sees what changed between two releases, which are commits at Reflex. */
const CHANGES_AT = 'https://github.com/webbertakken/takken.io/compare/{from}...{to}'

/**
 * What Reflex calls the events of this site. A page is called by its title, and by its path as well
 * where another page has the same one, for no two names may be alike.
 */
export const namesOf = (pages: readonly Titled[]) => {
  const own = pages.filter(hasOwnName)
  const titles = [...NAMES.map(({ name }) => name), ...own.map(({ title }) => title)]
  const isAlone = (title: string) => titles.indexOf(title) === titles.lastIndexOf(title)
  return {
    names: [
      ...NAMES,
      ...own.map(({ path, title }): Name => ({
        events: [['visit', 'page', path]],
        name: isAlone(title) ? title : `${title} (${path})`,
        means: `A visit opened the page "${title}".`,
      })),
    ],
    groups: GROUPS,
    changesAt: CHANGES_AT,
  }
}

const ENTITIES: Readonly<Record<string, string>> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#x27;': "'",
  '&#39;': "'",
}

const inText = (html: string): string =>
  html
    // Of what follows a `<`, only that behind its `>` is text.
    .split('<')
    .map((piece, nth) => (nth === 0 ? piece : piece.slice(piece.indexOf('>') + 1)))
    .join('')
    .replaceAll(/&(?:amp|lt|gt|quot|#x27|#39);/g, (entity) => ENTITIES[entity] ?? entity)
    .replaceAll(/\s+/g, ' ')
    .trim()

const TAGGED = /^(?:One|\d+) (?:post|doc|page)s? tagged with "(.+)"$/

/** The title of a built page without that of the site, or its heading where it has no title of its own. */
export const titleIn = (html: string, site: string): string | null => {
  const [, title = ''] = /<title[^>]*>([^<]*)<\/title>/.exec(html) ?? []
  const [, heading = ''] = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html) ?? []
  const own = inText(title).replace(new RegExp(`\\s*\\|\\s*${site}$`), '')
  const said = own === site || own === '' ? inText(heading) : own
  // How many posts a tag has changes with each post, and a name should not.
  return said.replace(TAGGED, 'Posts about $1').slice(0, 120) || null
}
