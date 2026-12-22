const LATIN =
  'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
const LATIN_EXT =
  'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF'
const BOX_DRAWING = 'U+23B8-23BD, U+2500-259F'
const LETTERS = 'U+0020, U+0041-005A, U+0061-007A'

const face = (family, weight, file, range) =>
  `@font-face{font-family:'${family}';font-weight:${weight};font-display:swap;src:url(/fonts/${file}.woff2) format('woff2');unicode-range:${range}}`

const faces = [
  ...[400, 500, 700].flatMap((weight) => [
    face('Fira Mono', weight, `fira-mono-latin-${weight}`, LATIN),
    face('Fira Mono', weight, `fira-mono-latin-ext-${weight}`, LATIN_EXT),
  ]),
  face('Fira Mono', 400, 'fira-mono-symbols-400', BOX_DRAWING),
  face('Shantell Sans', 500, 'shantell-sans-letters', LETTERS),
]

/**
 * Serves the site's typefaces from its own origin, so no page waits for another host. A browser
 * fetches a file only when a page uses its characters. Shantell Sans holds letters only: it letters
 * the drawing on the home page.
 */
module.exports = () => ({
  name: 'fonts',
  injectHtmlTags: () => ({
    headTags: [
      {
        tagName: 'link',
        attributes: {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: '/fonts/fira-mono-latin-400.woff2',
          crossorigin: 'anonymous',
        },
      },
      { tagName: 'style', innerHTML: faces.join('') },
    ],
  }),
})
