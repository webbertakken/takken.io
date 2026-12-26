import type { LoadContext, Plugin } from '@docusaurus/types'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { vocabularyOf } from '../domain/visits/vocabulary'

/** Writes down what the pages of this build may tell, for a release to hand over before it is live. */
export default function vocabularyPlugin({ generatedFilesDir }: LoadContext): Plugin {
  return {
    name: 'vocabulary-plugin',
    postBuild: async ({ routesPaths }) => {
      const pages = [...new Set(routesPaths)].filter((page) => page !== '/404.html')
      await writeFile(
        path.join(generatedFilesDir, 'vocabulary.json'),
        JSON.stringify(vocabularyOf(pages)),
      )
    },
  }
}
