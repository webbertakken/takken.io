import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Visits as AllVisits } from './Visits'

const telling = {
  event: vi.fn(),
  error: vi.fn(),
  isOn: vi.fn<() => Promise<boolean>>(),
  turn: vi.fn<(to: 'on' | 'off') => Promise<boolean>>(),
}
const tellReflex = vi.fn<(told: { version: string; path: string }) => typeof telling>()

vi.mock('@webbertakken/reflex/page', async (original) => ({
  ...(await original<object>()),
  tellReflex: (told: { version: string; path: string }) => tellReflex(told),
}))

/** Each page that loads has one of its own. */
let Visits: typeof AllVisits

beforeEach(async () => {
  vi.clearAllMocks()
  tellReflex.mockReturnValue(telling)
  vi.resetModules()
  Visits = (await import('./Visits')).Visits
})

describe('Visits', () => {
  it.each([[undefined], ['']])('tells nothing in a build of the version %j', async (version) => {
    Visits.start(version, ['/'])
    Visits.event('product', 'opened', 'minis')
    Visits.error(new Error('broken'))

    expect(tellReflex).not.toHaveBeenCalled()
    expect(await Visits.standing()).toBe('not here')
    expect(await Visits.turn('off')).toBe(false)
  })

  it('passes on what happens in a release', async () => {
    telling.turn.mockResolvedValue(true)
    const broken = new Error('broken')
    Visits.start('aa82ee8', ['/'])
    Visits.event('product', 'opened', 'minis')
    Visits.error(broken)

    expect(tellReflex.mock.calls[0]?.[0]).toMatchObject({ version: 'aa82ee8', path: '/api/reflex' })
    expect(telling.event).toHaveBeenCalledWith('product', 'opened', 'minis')
    expect(telling.error).toHaveBeenCalledWith(broken)
    expect(await Visits.turn('off')).toBe(true)
  })

  it('knows how the switch stands, and when it does not', async () => {
    telling.isOn.mockResolvedValueOnce(true).mockResolvedValueOnce(false)
    telling.isOn.mockRejectedValueOnce(new Error('away'))
    Visits.start('aa82ee8', ['/'])

    expect(await Visits.standing()).toBe('on')
    expect(await Visits.standing()).toBe('off')
    expect(await Visits.standing()).toBe('not known')
  })
})
