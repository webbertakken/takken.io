// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'

const told = vi.fn(async () => new Response(null, { status: 204 }))

const address = 'https://takken.io/api/reflex'

const visit = JSON.stringify({ version: 'a1b2c3d', by: 'person', runs: 1, visitor: true })

/** What the small address does for a browser that brings these cookies along. */
const from = async (cookie: string, init: RequestInit = { method: 'POST', body: visit }) => {
  vi.stubEnv('REFLEX_URL', 'https://reflex.example/harbour')
  vi.stubGlobal('fetch', told)
  const { default: small } = await import('./reflex')
  return small.fetch(new Request(address, { ...init, headers: { cookie } }))
}

describe('the small address', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.resetModules()
    told.mockClear()
  })

  it('passes a visit on', async () => {
    expect((await from('theme=dark')).status).toBe(204)
    expect(told).toHaveBeenCalledOnce()
  })

  it.each(['reflex=off', 'reflex-off=yes'])('tells nothing of a browser with %s', async (off) => {
    const answer = await from(off)

    expect(told).not.toHaveBeenCalled()
    expect(answer.headers.get('set-cookie')).toContain('reflex-off=yes')
  })

  it.each(['reflex=off', 'reflex-off=yes'])('counts again who had %s and wants to', async (off) => {
    const answer = await from(off, { method: 'PUT', body: 'on' })

    expect(answer.headers.getSetCookie().map((one) => one.split('; ', 2))).toEqual([
      ['reflex=', 'Max-Age=0'],
      ['reflex-off=', 'Max-Age=0'],
    ])
  })
})
