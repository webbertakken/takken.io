import type { ReactNode } from 'react'
import React from 'react'
import styles from './BookSpread.module.css'

const Doodle = ({ children }: { children: ReactNode }): React.JSX.Element => (
  <svg className={styles.doodle} viewBox="0 0 72 64" width="72" height="64" aria-hidden="true">
    {children}
  </svg>
)

/** A magnifying glass that finds a question. */
export const Exploring = (): React.JSX.Element => (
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

/** A mallet. */
export const Building = (): React.JSX.Element => (
  <Doodle>
    <g transform="rotate(-38 36 32)">
      <path className={styles.gold} d="M32 25h8c1 12 1 24 1 35-3 2-7 2-10 0 0-11 0-23 1-35Z" />
      <path
        className={styles.teal}
        d="M14 5c15-2 29-2 44 0 1 7 1 13 0 20-15 2-29 2-44 0-1-7-1-13 0-20Z"
      />
      <path d="M22 4.5c-1 7-1 14 0 21M50 4.5c1 7 1 14 0 21" />
    </g>
  </Doodle>
)

/** A sheet with a few plain lines, and the pencil that drew them. */
export const Simplifying = (): React.JSX.Element => (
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
export const Sharing = (): React.JSX.Element => (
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
