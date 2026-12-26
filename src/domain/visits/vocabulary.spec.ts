import matter from 'gray-matter'
// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { postOf, toolOf, vocabularyOf } from './vocabulary'

const vocabulary = vocabularyOf(['/', '/notes/go/', '/blog/tags/tools'])

const folders = (path: string): string[] =>
  readdirSync(path, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => name)

const posts = folders('blog')
  .map((folder) => matter(readFileSync(`blog/${folder}/index.mdx`, 'utf8')).data)
  .filter(({ draft }) => draft !== true)
  .map(({ slug }): string => slug)

describe('vocabulary', () => {
  it('knows every post, so add a new one here', () => {
    expect([...vocabulary.events.post.read].sort()).toEqual([...posts].sort())
    expect(vocabulary.steps).toEqual(expect.arrayContaining(posts.map((slug) => `/blog/${slug}`)))
  })

  it('knows every tool, so add a new one here', () => {
    const tools = folders('src/pages/tools')

    expect([...vocabulary.events.tool.used].sort()).toEqual([...tools].sort())
    expect(vocabulary.steps).toEqual(expect.arrayContaining(tools.map((name) => `/tools/${name}`)))
  })
})

describe('the pages of the site', () => {
  it('are told by themselves, with the parts that they are in', () => {
    expect(vocabulary.events).toMatchObject({
      visit: { part: ['/', '/notes', '/blog'], page: ['/', '/notes/go/', '/blog/tags/tools'] },
    })
  })
})

describe('toolOf', () => {
  it('knows a tool by its path', () => {
    expect(toolOf('/tools/text-analyser/')).toBe('text-analyser')
    expect(toolOf('/tools/text-analyser')).toBe('text-analyser')
    expect(toolOf('/tools/')).toBeUndefined()
  })
})

describe('postOf', () => {
  it('knows a post by its path', () => {
    expect(postOf('/blog/cleaning-a-cpu')).toBe('cleaning-a-cpu')
    expect(postOf('/mindset/ikigai')).toBeUndefined()
  })
})
