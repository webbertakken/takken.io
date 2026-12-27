type Route = { readonly path?: string | readonly string[]; readonly routes?: readonly Route[] }

/** The pages of the site, out of the routes that Docusaurus made. One that holds others is none itself. */
export const pagesIn = (routes: readonly Route[]): string[] => [
  ...new Set(
    routes
      .flatMap(({ path = [], routes: within }) => (within ? pagesIn(within) : path))
      .filter((path) => path.startsWith('/')),
  ),
]
