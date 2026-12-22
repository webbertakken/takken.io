import Link from '@docusaurus/Link'
import type { ReactNode } from 'react'
import React from 'react'

interface Props {
  href: string
  className?: string
  children: ReactNode
}

/** A link that opens other sites in a new tab, and says so to screen readers. */
const OffSiteLink = ({ href, className, children }: Props): React.JSX.Element => {
  const isOffSite = href.startsWith('http')

  return (
    <Link
      to={href}
      className={className}
      {...(isOffSite && { target: '_blank', rel: 'noreferrer' })}
    >
      {children}
      {isOffSite && <span className="sr-only">{' (opens in a new tab)'}</span>}
    </Link>
  )
}

export default OffSiteLink
