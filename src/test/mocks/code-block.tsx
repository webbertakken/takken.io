import type { ReactNode } from 'react'

/** Stand-in for Docusaurus' CodeBlock. */
const CodeBlock = ({ children }: { children: ReactNode }) => <pre>{children}</pre>

export default CodeBlock
