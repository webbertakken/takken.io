import path from 'path'
import { transformWithOxc, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// Dive times are rendered in the diver's own timezone, so tests that assert on
// formatted dates need a fixed one. Set before the workers spawn so they
// inherit it.
process.env.TZ = 'UTC'

// The themes of some plugins ship JSX in `.js` files, which only Docusaurus' bundler reads.
const themeJsx: Plugin = {
  name: 'theme-jsx',
  enforce: 'pre',
  transform: (code, id) =>
    /(?:docusaurus-plugin-content-gists|plugin-ideal-image)\/lib\/theme\/.*\.js$/.test(id)
      ? transformWithOxc(code, id, { lang: 'jsx' })
      : undefined,
}

export default defineConfig({
  plugins: [themeJsx],
  resolve: {
    alias: {
      // More specific aliases must precede the general `@site` prefix alias.
      '@site/src/theme/IdealImage': path.resolve(
        import.meta.dirname,
        './src/test/mocks/ideal-image.tsx',
      ),
      '@site': path.resolve(import.meta.dirname),
      '@theme-original/IdealImage': path.resolve(
        import.meta.dirname,
        './src/test/mocks/theme-original-ideal-image.tsx',
      ),
      '@theme-original/TOCItems': path.resolve(
        import.meta.dirname,
        './src/test/mocks/theme-original-toc-items.tsx',
      ),
      '@theme/GistLayout': path.resolve(import.meta.dirname, './src/test/mocks/gist-layout.tsx'),
      '@theme/CodeBlock': path.resolve(import.meta.dirname, './src/test/mocks/code-block.tsx'),
      '@theme/IdealImageLegacy': path.resolve(
        import.meta.dirname,
        './node_modules/@docusaurus/plugin-ideal-image/lib/theme/IdealImageLegacy/index.js',
      ),
      '@docusaurus/Translate': path.resolve(
        import.meta.dirname,
        './src/test/mocks/docusaurus-translate.ts',
      ),
      '@docusaurus/ErrorBoundary': path.resolve(
        import.meta.dirname,
        './src/test/mocks/docusaurus-error-boundary.tsx',
      ),
      '@docusaurus/useGlobalData': path.resolve(
        import.meta.dirname,
        './src/test/mocks/docusaurus.ts',
      ),
      '@docusaurus/Link': path.resolve(import.meta.dirname, './src/test/mocks/docusaurus-link.tsx'),
      '@theme/ToolPage/ToolPage': path.resolve(
        import.meta.dirname,
        './src/test/mocks/tool-page.tsx',
      ),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    env: { TZ: 'UTC' },
    setupFiles: ['./src/test/setup.ts'],
    server: {
      deps: { inline: ['docusaurus-plugin-content-gists', '@docusaurus/plugin-ideal-image'] },
    },
    // Exclude post-build tests from regular test runs
    exclude: ['**/node_modules/**', '**/tests/post-build/**'],
    coverage: {
      provider: 'v8',
      reporter: ['html', 'lcov', 'clover'],
    },
  },
})
