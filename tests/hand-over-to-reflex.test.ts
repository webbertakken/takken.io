import { describe, expect, it } from 'vitest'
import { handoverFor } from '../scripts/hand-over-to-reflex.mjs'

const release = {
  VERCEL_ENV: 'production',
  VERCEL_GIT_COMMIT_SHA: 'a1b2c3',
  REFLEX_URL: 'https://reflex.example/a-site',
  REFLEX_KEY: 'a key',
}

describe('what a release hands over to Reflex', () => {
  it('is what the site may tell, and where its lines come from', () => {
    expect(handoverFor(release)).toEqual({
      env: { REFLEX_URL: 'https://reflex.example', REFLEX_KEY: 'a key' },
      commands: [
        ['vocabulary', 'a-site', '.docusaurus/vocabulary.json'],
        ['maps', 'a-site', 'a1b2c3', 'build'],
      ],
    })
  })

  it.each([
    [{ VERCEL_ENV: 'preview' }, 'this build is no release'],
    [{ REFLEX_KEY: '' }, 'REFLEX_URL, REFLEX_KEY or the commit is not set'],
    [{ REFLEX_URL: undefined }, 'REFLEX_URL, REFLEX_KEY or the commit is not set'],
    [{ VERCEL_GIT_COMMIT_SHA: undefined }, 'REFLEX_URL, REFLEX_KEY or the commit is not set'],
  ])('is nothing with %o', (told, skipped) => {
    expect(handoverFor({ ...release, ...told })).toEqual({ skipped })
  })
})
