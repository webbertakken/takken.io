import { spawnSync } from 'node:child_process'
import { globSync, rmSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

/** What to run before a release goes live, or why there is nothing to hand over. */
export const handoverFor = ({ VERCEL_ENV, VERCEL_GIT_COMMIT_SHA, REFLEX_URL, REFLEX_KEY }) => {
  if (VERCEL_ENV !== 'production') return { skipped: 'this build is no release' }
  if (!REFLEX_URL || !REFLEX_KEY || !VERCEL_GIT_COMMIT_SHA) {
    return { skipped: 'REFLEX_URL, REFLEX_KEY or the commit is not set' }
  }
  const { origin, pathname } = new URL(REFLEX_URL)
  const project = pathname.slice(1)
  return {
    // The site tells its own project at Reflex, and the command asks Reflex itself.
    env: { REFLEX_URL: origin, REFLEX_KEY },
    // Reflex takes no name for an event that it does not know, so names come after the vocabulary.
    commands: [
      ['vocabulary', project, '.docusaurus/vocabulary.json'],
      ['names', project, '.docusaurus/names.json'],
      ['maps', project, VERCEL_GIT_COMMIT_SHA, 'build'],
    ],
  }
}

const reflex = (env, folder) => (command) => {
  const { status } = spawnSync('reflex', command, {
    cwd: folder,
    env,
    stdio: 'inherit',
    timeout: 120_000,
  })
  return status === 0
}

/**
 * Tells Reflex what this release may say and where its lines come from, and takes the source maps
 * out of what is served. A Reflex that is away holds no release up.
 */
export const handOver = (environment, folder) => {
  const { skipped, env, commands = [] } = handoverFor(environment)
  if (skipped) console.log(`Nothing is handed over to Reflex: ${skipped}.`)

  const takes = reflex({ ...environment, ...env }, folder)
  const failed = commands.filter((command) => !takes(command)).map(([name]) => name)
  if (failed.length > 0) {
    console.error(
      `Reflex did not take: ${failed.join(', ')}. This release tells it less than it could.`,
    )
  }

  const maps = globSync('build/**/*.map', { cwd: folder })
  for (const map of maps) rmSync(path.join(folder, map))
  console.log(`${maps.length} source maps are not served.`)
}

if (import.meta.url === pathToFileURL(path.resolve(process.argv[1] ?? '')).href) {
  handOver(process.env, process.cwd())
}
