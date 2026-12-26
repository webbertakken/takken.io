import { tellReflex } from 'reflex-site/page'
import { vocabularyOf } from './vocabulary'

type Telling = ReturnType<typeof tellReflex<ReturnType<typeof vocabularyOf>>>

/** Null on the server, on a preview and while developing, where nothing is told. */
let telling: Telling | null = null

/** What a visit tells of itself, which is never who somebody is. */
export const Visits = {
  /** Once in each page that loads. A page of no version is not one that visitors see. */
  start: (version: unknown, pages: readonly string[]): void => {
    if (typeof version === 'string' && version !== '')
      telling = tellReflex({ vocabulary: vocabularyOf(pages), version, path: '/api/reflex' })
  },

  event: (...event: Parameters<Telling['event']>): void => telling?.event(...event),

  /** An error that the site or Docusaurus caught, for that never reaches the window. */
  error: (thrown: unknown): void => telling?.error(thrown),

  /** Whether this browser is counted, or null when that cannot be known. */
  isOn: async (): Promise<boolean | null> => (await telling?.isOn().catch(() => null)) ?? null,

  /** Turns it on or off, and says whether that was done. */
  turn: async (to: 'on' | 'off'): Promise<boolean> =>
    (await telling?.turn(to).catch(() => false)) ?? false,
} as const
