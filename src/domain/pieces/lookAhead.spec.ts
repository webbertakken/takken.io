import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { lookAheadQuietly } from './lookAhead'

const lost = new Error('Loading chunk 4640 failed.')

/** A site as Docusaurus leaves it, whose look ahead at a page ends as told. */
const lookingAhead = (outcome: false | Promise<void[]>) => {
  const docusaurus = { prefetch: vi.fn(), preload: vi.fn((_url: string) => outcome) }
  const site = { docusaurus: Object.freeze(docusaurus) }
  lookAheadQuietly(site)
  return { site, docusaurus }
}

describe('lookAheadQuietly', () => {
  beforeEach(() => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('fetches the pieces of the page that was asked for', async () => {
    const { site, docusaurus } = lookingAhead(Promise.resolve([]))

    await expect(site.docusaurus.preload('/mindset')).resolves.toEqual([])
    expect(docusaurus.preload).toHaveBeenCalledWith('/mindset')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('lets no piece that is gone go uncaught, and says so', async () => {
    const { site } = lookingAhead(Promise.reject(lost))

    await expect(site.docusaurus.preload('/mindset')).resolves.toEqual([])
    expect(console.warn).toHaveBeenCalledWith(expect.any(String), lost)
  })

  it('passes on that nothing was to be fetched', () => {
    const { site } = lookingAhead(false)

    expect(site.docusaurus.preload('/mindset')).toBe(false)
  })

  it('leaves the rest as Docusaurus made it', () => {
    const { site, docusaurus } = lookingAhead(false)

    expect(site.docusaurus.prefetch).toBe(docusaurus.prefetch)
  })
})
