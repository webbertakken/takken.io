import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { handOver, handoverFor } from '../scripts/hand-over-to-reflex.mjs'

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
      names: { to: 'https://reflex.example/a-site/names', from: '.docusaurus/names.json' },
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

describe('handing a release over', () => {
  let folder: string
  const at = (name: string) => path.join(folder, name)

  /** A command `reflex` that writes down what it was asked, and refuses what is named. */
  const reflexThatRefuses = (refused: string) => {
    const script = `#!/bin/sh\necho "$REFLEX_URL $*" >> asked\n[ "$1" != "${refused}" ]\n`
    writeFileSync(at('reflex'), script, { mode: 0o755 })
    return { ...release, PATH: `${folder}:/usr/bin:/bin` }
  }

  beforeEach(() => {
    folder = mkdtempSync(path.join(tmpdir(), 'hand-over-'))
    mkdirSync(at('build/assets'), { recursive: true })
    mkdirSync(at('.docusaurus'))
    writeFileSync(at('.docusaurus/names.json'), '{"names":[]}')
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('taken')))
    writeFileSync(at('build/assets/main.js'), '')
    writeFileSync(at('build/assets/main.js.map'), '')
    vi.spyOn(console, 'log').mockReturnValue()
    vi.spyOn(console, 'error').mockReturnValue()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    rmSync(folder, { recursive: true })
  })

  it('tells Reflex both, and serves no source map', async () => {
    await handOver(reflexThatRefuses('nothing'), folder)

    expect(readFileSync(at('asked'), 'utf8').split('\n')).toEqual([
      'https://reflex.example vocabulary a-site .docusaurus/vocabulary.json',
      'https://reflex.example maps a-site a1b2c3 build',
      '',
    ])
    expect(fetch).toHaveBeenCalledWith(
      'https://reflex.example/a-site/names',
      expect.objectContaining({
        method: 'PUT',
        body: '{"names":[]}',
        headers: expect.objectContaining({ authorization: 'Bearer a key' }),
      }),
    )
    expect(console.error).not.toHaveBeenCalled()
    expect(existsSync(at('build/assets/main.js.map'))).toBe(false)
    expect(existsSync(at('build/assets/main.js'))).toBe(true)
  })

  it('goes on when Reflex refuses something, and says what', async () => {
    await handOver(reflexThatRefuses('vocabulary'), folder)

    expect(readFileSync(at('asked'), 'utf8')).toContain('maps a-site')
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('did not take: vocabulary.'))
    expect(existsSync(at('build/assets/main.js.map'))).toBe(false)
  })

  it.each([
    ['refuses them', () => Promise.resolve(new Response('no such event', { status: 400 }))],
    ['is away', () => Promise.reject(new Error('no such event'))],
  ])('goes on without names when Reflex %s, and says why', async (_, answer) => {
    vi.stubGlobal('fetch', vi.fn(answer))
    await handOver(reflexThatRefuses('nothing'), folder)

    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('no such event'))
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining('did not take: names.'))
    expect(existsSync(at('build/assets/main.js.map'))).toBe(false)
  })

  it('asks nothing for a build that is no release, and still serves no source map', async () => {
    await handOver({ ...reflexThatRefuses('nothing'), VERCEL_ENV: 'preview' }, folder)

    expect(existsSync(at('asked'))).toBe(false)
    expect(fetch).not.toHaveBeenCalled()
    expect(console.log).toHaveBeenCalledWith(expect.stringContaining('this build is no release'))
    expect(existsSync(at('build/assets/main.js.map'))).toBe(false)
  })
})
