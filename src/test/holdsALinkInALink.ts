import { SAXParser } from 'parse5-sax-parser'

/** Also says where the last tag stands: in HTML, or in a drawing or formula. */
class Tags extends SAXParser {
  get inForeignContent(): boolean {
    return this.parserFeedbackSimulator.inForeignContent
  }
}

/**
 * Whether a page was written with a link inside a link. Each tag is heard as written: a parser
 * that builds a tree would take the two links apart, as a browser does, and hide them.
 */
export const holdsALinkInALink = (html: string): boolean => {
  let open = 0
  let deepest = 0

  const parser = new Tags()
  parser.on('startTag', ({ tagName, selfClosing }) => {
    if (tagName !== 'a') return
    deepest = Math.max(deepest, open + 1)
    // A slash closes a tag within a drawing or formula only; HTML ignores it.
    if (!(selfClosing && parser.inForeignContent)) open += 1
  })
  parser.on('endTag', ({ tagName }) => {
    if (tagName === 'a') open = Math.max(0, open - 1)
  })
  parser.end(html)

  return deepest > 1
}
