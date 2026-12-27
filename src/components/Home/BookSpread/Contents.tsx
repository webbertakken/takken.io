import Link from '@docusaurus/Link'
import React from 'react'
import { Visits } from '../../../domain/visits/Visits'
import type { Chapter, ContentsEntry } from '../chapters'
import styles from './BookSpread.module.css'

const Entry = ({ entry }: { entry: ContentsEntry }): React.JSX.Element => (
  <li>
    <Link
      to={entry.href}
      className={entry.picture && `${styles.print} ${styles.drawing}`}
      {...(entry.external && { target: '_blank', rel: 'noreferrer' })}
      onClick={() => entry.product && Visits.event('product', 'opened', entry.product)}
    >
      {entry.picture && <img {...entry.picture} alt="" />}
      {entry.title}
      {entry.external && <span className="sr-only">{' (opens in a new tab)'}</span>}
    </Link>
    {entry.note && <span className={styles.note}>{entry.note}</span>}
  </li>
)

/** The right-hand page: what a visitor finds on the site, chapter by chapter. */
const Contents = ({ chapters }: { chapters: ReadonlyArray<Chapter> }): React.JSX.Element => (
  <nav className={styles.contents} aria-label="Contents">
    {chapters.map((chapter) => (
      <section key={chapter.title}>
        <h2>{chapter.title}</h2>
        <ul>
          {chapter.entries.map((entry) => (
            <Entry key={entry.href} entry={entry} />
          ))}
        </ul>
      </section>
    ))}
  </nav>
)

export default Contents
