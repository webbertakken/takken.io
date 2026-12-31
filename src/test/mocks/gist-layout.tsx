import type { ReactNode } from 'react'

/** Stand-in for the layout of the gists plugin (no @theme/Layout). */
const GistLayout = ({ children }: { children: ReactNode }) => <div>{children}</div>

export default GistLayout
