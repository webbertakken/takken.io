// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { pagesIn } from './pagesIn'

describe('pagesIn', () => {
  it('has each page once, and neither what holds others nor the page for none', () => {
    const notes = { path: '/notes', routes: [{ path: '/notes/go/' }, { path: '/notes/rust/' }] }

    expect(pagesIn([{ path: '/blog/' }, notes, { path: '/blog/' }, { path: '*' }])).toEqual([
      '/blog/',
      '/notes/go/',
      '/notes/rust/',
    ])
  })
})
