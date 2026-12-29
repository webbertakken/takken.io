import { SAXParser } from 'parse5-sax-parser'

/**
 * Whether a page was written with a link inside a link. Each tag is heard as written: a parser
 * that builds a tree would take the two links apart, as a browser does, and hide them.
 */
export const holdsALinkInALink = (html: string): boolean => {
  let open = 0
  let deepest = 0

  const parser = new SAXParser()
  parser.on('startTag', ({ tagName }) => {
    if (tagName === 'a') deepest = Math.max(deepest, ++open)
  })
  parser.on('endTag', ({ tagName }) => {
    if (tagName === 'a') open -= 1
  })
  parser.end(html)

  return deepest > 1
}
