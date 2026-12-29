import type { Props } from '@theme/TOCItems'
import React from 'react'

/** Shows each entry as the theme does: its HTML, inside a link to its heading. */
const TOCItems = ({ toc }: Props) => (
  <ul>
    {toc.map(({ id, value }) => (
      <li key={id}>
        <a href={`#${id}`} dangerouslySetInnerHTML={{ __html: value }} />
      </li>
    ))}
  </ul>
)

export default TOCItems
