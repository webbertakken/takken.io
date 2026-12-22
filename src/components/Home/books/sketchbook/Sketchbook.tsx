import React from 'react'
import Elsewhere from '../../BookSpread/Elsewhere'
import BookFace from '../shared/BookFace'
import OffSiteLink from '../shared/OffSiteLink'
import Portrait from '../shared/Portrait'
import type { Entry } from './content'
import { learned, made, wrote } from './content'
import { Arrow, Corrected, Curious, Dig, Simple } from './Doodles'
import styles from './Sketchbook.module.css'

/** How Webber works, drawn as the loop it is. */
const Loop = (): React.JSX.Element => (
  <div className={styles.loop}>
    <ol>
      <li>
        <Curious />
        Something makes me curious.
      </li>
      <li>
        <Dig />I dig until I reach the essence.
      </li>
      <li>
        <Simple />I put it simply: in words, a drawing or a tool.
      </li>
      <li>
        <Corrected />
        <span>
          You{' '}
          <a href="mailto:webber@takken.io" className={styles.unbroken}>
            tell me
          </a>{' '}
          what I got wrong.
        </span>
      </li>
    </ol>
    <Arrow className={styles.toRight} />
    <Arrow className={styles.toBottom} />
    <Arrow className={styles.toLeft} />
    <Arrow className={styles.toTop} />
  </div>
)

const List = ({
  title,
  entries,
  className,
}: {
  title: string
  entries: ReadonlyArray<Entry>
  className?: string
}): React.JSX.Element => (
  <section className={className}>
    <h2>{title}</h2>
    <ul>
      {entries.map(({ title: name, href, note }) => (
        <li key={href}>
          <OffSiteLink href={href}>{name}</OffSiteLink>
          <span>{note}</span>
        </li>
      ))}
    </ul>
  </section>
)

/** The home page as a wire-bound sketchbook: how the work happens, then what came of it. */
const Sketchbook = (): React.JSX.Element => (
  <div className={styles.book}>
    <BookFace family="Shantell Sans" files={{ '400 700': 'shantell-sans.woff2' }} />
    <div className={`${styles.sheet} ${styles.left}`}>
      <header className={styles.intro}>
        <div>
          <h1>
            Hi, I'm Webber.
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
              <path className={styles.underline} d="M3 8C60 2 118 3 170 5s88 2 127-2" />
            </svg>
          </h1>
          <p>
            I'm a techie from Holland, still learning. Everything in this book came about the same
            way:
          </p>
        </div>
        <div className={styles.photo}>
          <Portrait sizes="8.5rem" />
        </div>
      </header>
      <Loop />
      <footer className={styles.foot}>
        <Elsewhere />
      </footer>
    </div>
    <div className={styles.wire} aria-hidden="true" />
    <div className={`${styles.sheet} ${styles.right}`}>
      <List title="Things I made" entries={made} className={styles.made} />
      <section className={styles.drew}>
        <h2>Things I drew</h2>
        <OffSiteLink href="/notes/visuals#iceberg-of-disconnect" className={styles.drawing}>
          <img
            src="/images/home/iceberg-240.webp"
            srcSet="/images/home/iceberg-240.webp 240w, /images/home/iceberg-480.webp 480w"
            sizes="11rem"
            width={240}
            height={300}
            alt=""
          />
          <span>Iceberg of disconnect</span>
        </OffSiteLink>
      </section>
      <List title="Things I wrote" entries={wrote} className={styles.wrote} />
      <List title="Things I learned" entries={learned} className={styles.learned} />
      <p className={styles.free}>All of it is free. Help yourself.</p>
    </div>
  </div>
)

export default Sketchbook
