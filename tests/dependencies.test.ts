// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const settings = read('.yarnrc.yml')
const { dependenciesMeta = {} } = JSON.parse(read('package.json')) as {
  dependenciesMeta?: Record<string, { built?: boolean }>
}

describe('what an install takes in', () => {
  it('holds back every version younger than three days, in every scope', () => {
    const ages = [...settings.matchAll(/npmMinimalAgeGate: *(.*)/g)].map((match) => match[1])

    expect(ages).toEqual(['3d'])
  })

  it('names one exact version in each exception to that', () => {
    const [, list = ''] = /^npmPreapprovedPackages:((?:\n[ #].*)*)/m.exec(settings) ?? []
    const entries = [...list.matchAll(/^ *- *['"]?([^'"\s]+)/gm)].map((match) => match[1])

    expect(entries.filter((entry) => !/.@\d+\.\d+\.\d+/.test(entry))).toEqual([])
  })

  it('runs the install script of canvas alone, which fetches its native build', () => {
    const built = Object.keys(dependenciesMeta).filter((name) => dependenciesMeta[name].built)

    expect(settings).not.toMatch(/^enableScripts: *true/m)
    expect(built).toEqual(['canvas'])
  })
})
