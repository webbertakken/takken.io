import { describe, expect, it } from 'vitest'
import { senderOf } from './cameFrom'
import { namesOf, titleIn } from './names'
import { vocabularyOf } from './vocabulary'

const page = (path: string, title: string) => ({ path, title })

describe('the names of a page', () => {
  it('is its title, and its path as well where two have the same', () => {
    const { names } = namesOf([
      page('/', 'Takken.io'),
      page('/tools/', 'Tools'),
      page('/tools/text-analyser/', 'Text analyser'),
      page('/blog/tags', 'Tags'),
      page('/mindset/tags', 'Tags'),
    ])

    expect(
      names.filter(({ means }) => means.includes('opened the page "')).map(({ name }) => name),
    ).toEqual(['Text analyser', 'Tags (/blog/tags)', 'Tags (/mindset/tags)'])
  })

  it('is read from what was built', () => {
    const titled = (title: string, h1 = '') =>
      titleIn(`<title data-rh="true">${title}</title><h1 class="a">${h1}</h1>`, 'Takken.io')

    expect(titled('Cleaning a CPU | Takken.io')).toBe('Cleaning a CPU')
    expect(titled('Takken.io', 'starship<b>.toml</b>')).toBe('starship.toml')
    expect(titled('Windows &amp; Linux | Takken.io')).toBe('Windows & Linux')
    expect(titled('4 posts tagged with &quot;Agents&quot; | Takken.io')).toBe('Posts about Agents')
    expect(titled('Takken.io')).toBeNull()
    expect(titleIn('nothing', 'Takken.io')).toBeNull()
  })
})

describe('the names of the events', () => {
  it('say Direct of whoever came by no site that says so', () => {
    const { names } = namesOf([])

    expect(names.find(({ name }) => name === 'Direct')?.events).toEqual([
      ['arrival', 'from', senderOf('', 'takken.io')],
    ])
  })

  it('are for events that the site may tell, and each group holds names that are there', () => {
    const { names, groups } = namesOf([])
    const pages = ['garmin', 'suunto'].map((vendor) => `/tools/${vendor}-to-ssi-dive-log-helper/`)
    const events: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> =
      vocabularyOf(['/', ...pages]).events
    const isTold = ([category, action, type]: readonly [string, string, string?]) =>
      type === undefined
        ? events[category]?.[action] !== undefined
        : events[category]?.[action]?.includes(type)

    expect(names.flatMap((one) => one.events).filter((event) => !isTold(event))).toEqual([])
    const known = names.map(({ name }) => name)
    expect(groups.flatMap(({ holds }) => holds).filter((name) => !known.includes(name))).toEqual([])
  })
})
