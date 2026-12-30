/**
 * Docusaurus asks for the pieces of a page as the pointer reaches a link to it, and catches nothing
 * of that. A newer release may be live by then, and the pieces of the open one gone with it. Nothing
 * is lost: a press on the link asks again, and Docusaurus then loads that page anew.
 */
export const lookAheadQuietly = (site: Pick<Window, 'docusaurus'>): void => {
  const { prefetch, preload } = site.docusaurus
  site.docusaurus = Object.freeze({
    prefetch,
    preload: (url: string) => {
      const pieces = preload(url)
      return (
        pieces &&
        pieces.catch((lost: unknown) => {
          console.warn('The pieces of a page were not fetched ahead.', lost)
          return []
        })
      )
    },
  })
}
