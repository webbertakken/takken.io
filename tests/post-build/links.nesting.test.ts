import { readFileSync } from 'fs'
import { glob } from 'glob'
import { join, relative } from 'path'
import { beforeAll, describe, expect, it } from 'vitest'

/** What may hold the letters of a tag without being one. */
const notMarkup = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g

/** Read as written: a parser would take the two links apart, as a browser does, and hide it. */
const holdsALinkInALink = (html: string): boolean => {
  let open = 0
  for (const [tag] of html.replace(notMarkup, '').matchAll(/<\/?a(?=[\s/>])/g)) {
    open += tag === '<a' ? 1 : -1
    if (open > 1) return true
  }
  return false
}

describe('built pages', () => {
  const build = join(process.cwd(), 'build')
  let pages: string[] = []

  beforeAll(async () => {
    pages = await glob(join(build, '**/*.html'))
  })

  // A browser takes such links apart, so React finds another page than it built and draws it again.
  it('holds no link within a link', () => {
    const broken = pages
      .filter((page) => holdsALinkInALink(readFileSync(page, 'utf8')))
      .map((page) => relative(build, page))

    expect(pages.length).toBeGreaterThan(0)
    expect(broken).toEqual([])
  })
})
