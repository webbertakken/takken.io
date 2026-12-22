import type { ReactNode } from 'react'
import React from 'react'
import styles from './BookSpread.module.css'

const Doodle = ({ children }: { children: ReactNode }): React.JSX.Element => (
  <svg className={styles.doodle} viewBox="0 0 72 64" width="72" height="64" aria-hidden="true">
    {children}
  </svg>
)

/** A magnifying glass that finds a question. */
export const Curiosity = (): React.JSX.Element => (
  <Doodle>
    <path
      className={styles.gold}
      d="M33 6c12-1 21 8 21 19 0 12-9 20-20 20S13 37 13 26 21 7 33 6Z"
    />
    <path className={styles.thick} d="M49 40c4 4 8 8 13 15" />
    <path d="M27 21c0-5 4-7 7-7 4 0 7 3 7 6 0 5-7 5-7 11" />
    <path className={styles.thick} d="M34 36.5v.6" />
  </Doodle>
)

/** A gem that lies under the surface. */
export const Essence = (): React.JSX.Element => (
  <Doodle>
    <path d="M4 20c8-1 14 0 20 0M48 20c7-1 13 0 20-.5" />
    <path d="M24 20c1 9 3 17 6 23M48 20c-1 9-3 17-6 23" />
    <path d="M36 5v20" strokeDasharray="4 5" />
    <path className={styles.teal} d="M27 45h18l5 6-14 11-14-11Z" />
    <path d="M22 51h28M31 51l5 11 5-11" />
  </Doodle>
)

/** A sheet with a few plain lines, and the pencil that drew them. */
export const Simplification = (): React.JSX.Element => (
  <Doodle>
    <path
      className={styles.paper}
      d="M14 7c11-1 22-1 32 0 1 16 1 33 0 50-11 1-22 1-32 0-1-17-1-34 0-50Z"
    />
    <path d="m21 31 8-13 7 13ZM21 40h18M21 48h11" />
    <path className={styles.gold} d="m60 14 6 4-17 27-7 5 1-9Z" />
  </Doodle>
)

/** Two speech bubbles: one that asks and one that answers. */
export const Interaction = (): React.JSX.Element => (
  <Doodle>
    <path
      className={styles.teal}
      d="M28 24c12-2 25-2 37 0 3 8 3 16 0 24-2 0-4 1-6 1l1 11-12-10c-7 0-14 0-20-2-3-8-3-16 0-24Z"
    />
    <path
      className={styles.pink}
      d="M7 6c13-2 27-2 40 0 3 8 3 17 0 25-7 1-14 2-21 2L14 43l1-11c-3 0-5 0-8-1-3-8-3-17 0-25Z"
    />
    <path className={styles.thick} d="M17 19v.6M27 19v.6M37 19v.6" />
  </Doodle>
)

/** A curved arrow in the hand of the iceberg drawing. It points right; turn it with CSS. */
export const Arrow = ({ className }: { className?: string }): React.JSX.Element => (
  <svg className={className} viewBox="0 0 64 28" width="64" height="28" aria-hidden="true">
    <path className={styles.stroke} pathLength="1" d="M4 21C16 7 34 4 51 12" />
    <path className={styles.head} d="m61 17-13 .5 5-11Z" />
  </svg>
)
