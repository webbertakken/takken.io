import { SAXParser } from 'parse5-sax-parser'

/**
 * Whether a page was written with a link inside a link. Each tag is heard as written: a parser
 * that builds a tree would take the two links apart, as a browser does, and hide them.
 */
export const holdsALinkInALink = (html: string): boolean => {
  let open = 0
  let deepest = 0
  let drawings = 0

  const parser = new SAXParser()
  parser.on('startTag', ({ tagName, selfClosing }) => {
    if (tagName === 'svg' && !selfClosing) drawings += 1
    if (tagName !== 'a') return
    deepest = Math.max(deepest, open + 1)
    // A slash closes a tag within a drawing only; HTML ignores it.
    if (!(selfClosing && drawings > 0)) open += 1
  })
  parser.on('endTag', ({ tagName }) => {
    if (tagName === 'svg') drawings = Math.max(0, drawings - 1)
    if (tagName === 'a') open = Math.max(0, open - 1)
  })
  parser.end(html)

  return deepest > 1
}
