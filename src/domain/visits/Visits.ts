import { tellReflex } from '@webbertakken/reflex/page'
import { vocabularyOf } from './vocabulary'

/** Whether this browser is counted: not here is a build that counts nobody. */
export type Standing = 'on' | 'off' | 'not here' | 'not known'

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

  standing: async (): Promise<Standing> => {
    if (telling === null) return 'not here'
    return telling.isOn().then(
      (isOn) => (isOn ? 'on' : 'off'),
      () => 'not known',
    )
  },

  /** Turns it on or off, and says whether that was done. */
  turn: async (to: 'on' | 'off'): Promise<boolean> => (await telling?.turn(to)) ?? false,
} as const
