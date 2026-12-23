import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import fontsPlugin from './fonts.cjs'

describe('fonts plugin', () => {
  const { headTags } = fontsPlugin().injectHtmlTags()
  const html = JSON.stringify(headTags)
  const files = [...html.matchAll(/\/fonts\/[\w-]+\.woff2/g)].map(([file]) => file)

  it('points only at font files this site serves', () => {
    expect(files.length).toBeGreaterThan(0)

    for (const file of files) {
      expect(existsSync(path.join(import.meta.dirname, '../../static', file))).toBe(true)
    }
  })

  it('asks no other host for a font', () => {
    expect(html).not.toContain('http')
  })
})
