import React from 'react'
import styles from './Hardback.module.css'

/** The outline of the right-hand page: dips into the spine, swells beside it, then lies flat. */
const page = (reach: number, drop: number): string =>
  `M500 ${18 + drop} C508 ${5 + drop} 536 ${drop} 590 ${drop} C715 ${drop} 850 ${5 + drop} ${reach} ${7 + drop} ` +
  `V${587 + drop} C850 ${585 + drop} 715 ${580 + drop} 590 ${580 + drop} C536 ${580 + drop} 508 ${585 + drop} 500 ${598 + drop} Z`

/** The ribbon: out of the spine, down the gutter, and over the bottom edge. */
const ribbon =
  'M500 12 C505 60 512 190 511 330 C510 470 504 560 506 652 L510.5 646 L515 652 C513 560 519.5 470 520 330 C520 190 512 60 503 12 Z'

/** The leaves that show under the open page, from the bottom of the stack up. */
const leaves = [5, 4, 3, 2, 1]

const Side = (): React.JSX.Element => (
  <>
    {leaves.map((leaf) => (
      <path key={leaf} d={page(984 + leaf * 2.2, leaf * 1.7)} className={styles.leaf} />
    ))}
    <path d={page(984, 0)} className={styles.page} />
    <path d={page(984, 0)} fill="url(#hardback-shade)" />
  </>
)

/** The paper of an open hardback, drawn once and stretched behind the text. */
const PageBlock = (): React.JSX.Element => (
  <svg
    className={styles.pageBlock}
    viewBox="0 0 1000 608"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hardback-shade" gradientUnits="userSpaceOnUse" x1="500" x2="984">
        <stop offset="0" className={styles.shadeGutter} />
        <stop offset="0.03" className={styles.shadeNear} />
        <stop offset="0.085" className={styles.shadeFar} />
        <stop offset="0.16" className={styles.shadeCrest} />
        <stop offset="0.36" className={styles.shadeFlat} />
        <stop offset="1" className={styles.shadeEdge} />
      </linearGradient>
      <linearGradient
        id="hardback-ribbon"
        gradientUnits="userSpaceOnUse"
        x1="0"
        x2="0"
        y1="12"
        y2="652"
      >
        <stop offset="0" className={styles.ribbonShade} />
        <stop offset="0.3" stopColor="transparent" />
        <stop offset="0.86" stopColor="transparent" />
        <stop offset="0.915" className={styles.ribbonShade} />
        <stop offset="0.94" stopColor="transparent" />
      </linearGradient>
    </defs>
    <Side />
    <g transform="matrix(-1 0 0 1 1000 0)">
      <Side />
    </g>
    <path d={ribbon} className={styles.ribbonOnPage} />
    <path d={ribbon} fill="url(#hardback-ribbon)" />
  </svg>
)

export default PageBlock
