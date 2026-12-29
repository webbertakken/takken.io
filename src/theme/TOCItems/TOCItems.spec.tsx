import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import TOCItems from './index'

const entryFor = (value: string): HTMLElement => {
  const page = document.createElement('div')
  page.innerHTML = renderToStaticMarkup(<TOCItems toc={[{ id: 'there', level: 3, value }]} />)

  return page.querySelector('li')!
}

describe('TOCItems', () => {
  it('keeps the words of a linked heading inside the one link of its entry', () => {
    const entry = entryFor('<a>Matrix rain</a>')

    expect(entry.innerHTML).toBe('<a href="#there">Matrix rain</a>')
  })

  it('takes a link with a class out, and what surrounds it stays', () => {
    const entry = entryFor('The <a class="layer"><code>matrix</code></a> layer')

    expect(entry.innerHTML).toBe('<a href="#there">The <code>matrix</code> layer</a>')
  })

  it('leaves tags that only begin like a link', () => {
    const entry = entryFor('<abbr>OBS</abbr> and <aside>more</aside>')

    expect(entry.innerHTML).toBe('<a href="#there"><abbr>OBS</abbr> and <aside>more</aside></a>')
  })
})
