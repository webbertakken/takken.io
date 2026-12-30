import type { LoadContext, Plugin } from '@docusaurus/types'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { namesOf, titleIn } from '../domain/visits/names'
import { vocabularyOf } from '../domain/visits/vocabulary'

/** A page is built as a file of its own, or as the first one of a folder. */
const htmlOf = async (folder: string, page: string): Promise<string | null> => {
  for (const file of [path.join(page, 'index.html'), `${page.replace(/\/$/, '')}.html`]) {
    try {
      return await readFile(path.join(folder, file), 'utf8')
    } catch {
      // The other one is tried next, and a page that has neither goes without a name.
    }
  }
  return null
}

/** Writes down what the pages of this build may tell, for a release to hand over before it is live. */
export default function vocabularyPlugin({ generatedFilesDir, siteConfig }: LoadContext): Plugin {
  return {
    name: 'vocabulary-plugin',
    postBuild: async ({ routesPaths, outDir }) => {
      const pages = [...new Set(routesPaths)].filter((page) => page !== '/404.html')
      await writeFile(
        path.join(generatedFilesDir, 'vocabulary.json'),
        JSON.stringify(vocabularyOf(pages)),
      )

      const titled = await Promise.all(
        pages.map(async (page) => {
          const html = await htmlOf(outDir, page)
          const title = html && titleIn(html, siteConfig.title)
          return title ? [{ path: page, title }] : []
        }),
      )
      await writeFile(
        path.join(generatedFilesDir, 'names.json'),
        JSON.stringify(namesOf(titled.flat())),
      )
    },
  }
}
