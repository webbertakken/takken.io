// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest'

const told = vi.fn(async () => new Response(null, { status: 204 }))

const address = 'https://takken.io/api/reflex'

const visit = JSON.stringify({ version: 'a1b2c3d', by: 'person', runs: 1, visitor: true })

const CHROME = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/158.0.0.0 Safari/537.36'

/** What the small address does for a browser that brings these cookies along. */
const from = async (
  cookie: string,
  init: RequestInit = { method: 'POST', body: visit },
  userAgent = CHROME,
) => {
  vi.stubEnv('REFLEX_URL', 'https://reflex.example/harbour')
  vi.stubGlobal('fetch', told)
  const { default: small } = await import('./reflex')
  const headers = { cookie, 'user-agent': userAgent }
  return small.fetch(new Request(address, { ...init, headers }))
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

  // As Google writes them: developers.google.com/crawling/docs/crawlers-fetchers
  it.each([
    'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GoogleOther) Chrome/158.0.8127.107 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.8127.107 Mobile Safari/537.36 (compatible; Google-InspectionTool/1.0)',
  ])('tells nothing of the fetcher %s', async (userAgent) => {
    const answer = await from('theme=dark', undefined, userAgent)

    expect(answer.status).toBe(204)
    expect(told).not.toHaveBeenCalled()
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
