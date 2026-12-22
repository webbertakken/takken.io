// @vitest-environment node
import { createRequire } from 'node:module'
import { describe, expect, it } from 'vitest'

/**
 * The build's HTML tooling gets a patched domutils through a resolution, outside the ranges it
 * declares. These run it through Node's own resolution, as the build does.
 */
const require = createRequire(import.meta.url)

type Selection = { text: () => string; find: (selector: string) => Selection; length: number }
type Cheerio = { load: (html: string) => (selector: string) => Selection }
type RenderKid = new () => {
  style: (rules: Record<string, object>) => void
  render: (markup: string) => string
}

describe('build-time HTML tooling', () => {
  it('selects and finds elements with cheerio', () => {
    const { load } = require('cheerio') as Cheerio
    const $ = load('<div id="post"><p class="intro">Hello</p><p>there</p></div>')

    expect($('#post p:first-child').text()).toBe('Hello')
    expect($('#post').find('.intro').length).toBe(1)
  })

  it('applies styles to markup with renderkid', () => {
    const Renderer = require('renderkid') as RenderKid
    const renderer = new Renderer()
    renderer.style({ 'div > em:last-child': { display: 'none' } })

    const output = renderer.render('<div>shown<em>hidden</em></div>')

    expect(output).toContain('shown')
    expect(output).not.toContain('hidden')
  })
})
