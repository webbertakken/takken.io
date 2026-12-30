/**
 * The part of webpack's runtime that fetches a piece of the site, which every `import()` goes
 * through. A piece that did not arrive is forgotten there, so asking again fetches it anew.
 */
export type Runtime = { e: (chunkId: string) => Promise<unknown> }

/** What is waited before each further try, in milliseconds. */
const WAITS = [500, 2500]

/** A browser may say it has no network while it has one, and never take that back. */
const LONGEST_WITHOUT_NETWORK = 30_000

/** Without a network a try is lost beforehand. */
const network = (): Promise<void> =>
  new Promise((resolve) => {
    if (navigator.onLine) return resolve()
    const goOn = () => {
      clearTimeout(lastly)
      window.removeEventListener('online', goOn)
      resolve()
    }
    const lastly = setTimeout(goOn, LONGEST_WITHOUT_NETWORK)
    window.addEventListener('online', goOn)
  })

const wait = async (milliseconds: number): Promise<void> => {
  await network()
  await new Promise((resolve) => setTimeout(resolve, milliseconds))
}

/**
 * Has the runtime ask again for a piece that did not arrive. The first render waits for every
 * piece of its page, and without them the page stays as the server wrote it: nothing in it works.
 */
export const askAgain = (runtime: Runtime): void => {
  const ask = runtime.e
  runtime.e = async (chunkId) => {
    for (const milliseconds of WAITS) {
      try {
        return await ask(chunkId)
      } catch (lost) {
        console.warn('A piece of the page did not load, asking again.', lost)
        await wait(milliseconds)
      }
    }
    return ask(chunkId)
  }
}
