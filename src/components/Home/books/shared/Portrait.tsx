import React from 'react'

interface Props {
  className?: string
  /** The width the portrait is shown at, in the syntax of the `sizes` attribute. */
  sizes: string
}

/** Webber's portrait, sent at the size it is shown. */
const Portrait = ({ className, sizes }: Props): React.JSX.Element => (
  <img
    className={className}
    src="/images/home/webber-384.webp"
    srcSet="/images/home/webber-192.webp 192w, /images/home/webber-384.webp 384w, /images/home/webber-576.webp 576w"
    sizes={sizes}
    width={384}
    height={384}
    alt="Portrait of Webber Takken, smiling, in a peach T-shirt"
    fetchPriority="high"
  />
)

export default Portrait
