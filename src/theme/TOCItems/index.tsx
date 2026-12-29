import TOCItems from '@theme-original/TOCItems'
import type { Props } from '@theme/TOCItems'
import React, { useMemo } from 'react'

/** The opening and closing tags of a link, and not those that only begin alike, such as `<abbr>`. */
const LINK_TAGS = /<\/?a(?=[\s>])[^>]*>/g

/**
 * Each entry of the table of contents is a link, around the HTML of its heading. Docusaurus keeps
 * a link that the heading was written with as `<a>` in there, and a browser takes a link within a
 * link apart. React then finds another page than the one that was built, and draws it again.
 */
export default function TOCItemsWrapper({ toc, ...props }: Props) {
  const unlinked = useMemo(
    () => toc.map((item) => ({ ...item, value: item.value.replace(LINK_TAGS, '') })),
    [toc],
  )

  return <TOCItems {...props} toc={unlinked} />
}
