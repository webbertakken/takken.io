import { readFileSync } from 'fs'
import { glob } from 'glob'
import { join, relative } from 'path'
import { beforeAll, describe, expect, it } from 'vitest'
import { holdsALinkInALink } from '../../src/test/holdsALinkInALink'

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
