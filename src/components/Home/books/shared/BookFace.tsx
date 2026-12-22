import Head from '@docusaurus/Head'
import React from 'react'

interface Props {
  family: string
  /** File name in `static/fonts`, per weight or weight range. */
  files: Readonly<Record<string, string>>
}

/** Declares a book's typeface in the document head, so its files load alongside the HTML. */
const BookFace = ({ family, files }: Props): React.JSX.Element => (
  <Head>
    {Object.values(files).map((file) => (
      <link
        key={file}
        rel="preload"
        as="font"
        type="font/woff2"
        href={`/fonts/${file}`}
        crossOrigin="anonymous"
      />
    ))}
    <style>
      {Object.entries(files)
        .map(
          ([weight, file]) =>
            `@font-face{font-family:'${family}';font-weight:${weight};font-display:swap;src:url(/fonts/${file}) format('woff2')}`,
        )
        .join('')}
    </style>
  </Head>
)

export default BookFace
