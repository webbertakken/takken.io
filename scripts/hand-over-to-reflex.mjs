import { spawnSync } from 'node:child_process'
import { globSync, readFileSync, rmSync } from 'node:fs'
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
    commands: [
      ['vocabulary', project, '.docusaurus/vocabulary.json'],
      ['maps', project, VERCEL_GIT_COMMIT_SHA, 'build'],
    ],
    // The command of this version of Reflex knows no names yet, so they go by themselves.
    names: { to: `${origin}/${project}/names`, from: '.docusaurus/names.json' },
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

/** Hands over what people call the pages and the events, and says why when Reflex does not take that. */
const nameThem = async ({ to, from }, key, folder) => {
  try {
    const answer = await fetch(to, {
      method: 'PUT',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: readFileSync(path.join(folder, from), 'utf8'),
      signal: AbortSignal.timeout(30_000),
    })
    if (answer.ok) return true
    console.error(`Reflex answered ${answer.status} to the names: ${await answer.text()}`)
  } catch (error) {
    console.error(`The names did not reach Reflex: ${error.message}`)
  }
  return false
}

/**
 * Tells Reflex what this release may say and where its lines come from, and takes the source maps
 * out of what is served. A Reflex that is away holds no release up.
 */
export const handOver = async (environment, folder) => {
  const { skipped, env, commands = [], names } = handoverFor(environment)
  if (skipped) console.log(`Nothing is handed over to Reflex: ${skipped}.`)

  const takes = reflex({ ...environment, ...env }, folder)
  const failed = commands.filter((command) => !takes(command)).map(([name]) => name)
  // Reflex takes no name for an event that it does not know, so they come after the vocabulary.
  if (names && !(await nameThem(names, env.REFLEX_KEY, folder))) failed.push('names')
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
  await handOver(process.env, process.cwd())
}
