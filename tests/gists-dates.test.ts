// @vitest-environment node
import GistListPage from 'docusaurus-plugin-content-gists/lib/theme/GistListPage'
import GistPage from 'docusaurus-plugin-content-gists/lib/theme/GistPage'
import { createElement, type ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

/**
 * The build draws these pages in UTC and a browser draws them again in the reader's zone. React
 * draws the whole page anew when the two say something else.
 */
const gist = {
  id: 'a-gist',
  description: 'A gist',
  // Just after and just before midnight, so that both sides of UTC would name another day.
  created_at: '2025-02-09T00:30:00Z',
  updated_at: '2026-07-10T23:30:00Z',
  files: { 'a.sh': { filename: 'a.sh', language: 'Shell', content: 'true' } },
}

const pages = [
  ['list of gists', GistListPage as ComponentType<object>, { gists: [gist] }],
  ['page of a gist', GistPage as ComponentType<object>, { gist }],
] as const

const drawnIn = (zone: string, page: ComponentType<object>, props: object): string => {
  vi.stubEnv('TZ', zone)
  return renderToStaticMarkup(createElement(page, props))
}

describe.each(pages)('the %s', (_name, page, props) => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('names the days of UTC', () => {
    const drawn = drawnIn('UTC', page, props)

    expect(drawn).toContain('Sun Feb 09 2025')
    expect(drawn).toContain('Fri Jul 10 2026')
  })

  it.each(['Pacific/Kiritimati', 'Pacific/Pago_Pago'])('is drawn in %s as it was built', (zone) => {
    const built = drawnIn('UTC', page, props)

    expect(drawnIn(zone, page, props)).toBe(built)
  })
})
