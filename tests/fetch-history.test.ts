import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const script = path.resolve(import.meta.dirname, '../scripts/fetch-history.sh')

/** Git as on a machine of its own: nothing of the one who runs the tests, such as a hook's GIT_DIR. */
const environment = {
  ...Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_'))),
  GIT_CONFIG_GLOBAL: '/dev/null',
  VERCEL_GIT_REPO_OWNER: 'someone',
  VERCEL_GIT_REPO_SLUG: 'a-site',
}

/** Twelve commits, a second apart: the first writes the page, and none after it touches that. */
const history = Array.from({ length: 12 }, (_, nth) => {
  const file = nth === 0 ? 'page.md' : 'other.md'
  return `commit refs/heads/main\ncommitter A <a@b.c> ${1000 + nth} +0000\ndata 0\nM 644 inline ${file}\ndata 1\n${nth % 10}\n`
}).join('')

describe('the history that a release is built with', () => {
  let folder: string
  const clone = () => path.join(folder, 'clone')
  const git = (where: string, ...command: string[]) =>
    execFileSync('git', ['-C', where, ...command], { env: environment, encoding: 'utf8' }).trim()
  const dateOfPage = () => git(clone(), 'log', '-1', '--format=%ct', '--', 'page.md')

  beforeAll(() => {
    folder = mkdtempSync(path.join(tmpdir(), 'history-'))
    const origin = path.join(folder, 'origin')
    execFileSync('git', ['init', '--quiet', '--initial-branch=main', origin], { env: environment })
    execFileSync('git', ['-C', origin, 'fast-import', '--quiet'], {
      env: environment,
      input: history,
    })
    // As Vercel clones.
    git(folder, 'clone', '--quiet', '--depth=10', `file://${origin}`, clone())
  })

  afterAll(() => {
    rmSync(folder, { recursive: true, force: true })
  })

  it('dates a page by its own last change, however long ago that was', () => {
    expect(dateOfPage()).toBe('1002')

    const run = () =>
      execFileSync(script, {
        cwd: clone(),
        env: {
          ...environment,
          VERCEL_GIT_COMMIT_SHA: git(clone(), 'rev-parse', 'HEAD'),
          GIT_CONFIG_COUNT: '1',
          GIT_CONFIG_KEY_0: `url.file://${path.join(folder, 'origin')}.insteadOf`,
          GIT_CONFIG_VALUE_0: 'https://github.com/someone/a-site.git',
        },
        encoding: 'utf8',
      })

    expect(run()).toContain('12 commits')
    expect(dateOfPage()).toBe('1000')
    // A clone that has all of it already asks nobody.
    expect(run()).toContain('12 commits')
  })
})
