import React from 'react'
import Elsewhere from '../../BookSpread/Elsewhere'
import OffSiteLink from '../shared/OffSiteLink'
import Portrait from '../shared/Portrait'
import { chapters } from './content'
import styles from './Hardback.module.css'
import PageBlock from './PageBlock'

const Letter = (): React.JSX.Element => (
  <article className={styles.letter}>
    <h1>Hi, I'm Webber.</h1>
    <figure className={styles.print}>
      <Portrait sizes="9.5rem" />
      <figcaption>Webber, 2026</figcaption>
    </figure>
    <p>
      I'm a techie from Holland, still learning. I like to dig into a subject until I can put it
      simply.
    </p>
    <p>
      This is where I keep the results. Some became writing, some became drawings, and some became
      things you can use. All of it is free.
    </p>
    <p>
      If something is unclear or wrong, please <a href="mailto:webber@takken.io">tell me</a>. That's
      usually where my next lesson starts.
    </p>
    <p className={styles.signature}>Webber</p>
    <p className={styles.postscript}>
      P.S. If I'm slow to reply, I'm probably under water, on a slope, or on a ferry with an
      audiobook.
    </p>
  </article>
)

const Contents = (): React.JSX.Element => (
  <nav className={styles.contents} aria-labelledby="hardback-contents">
    <h2 id="hardback-contents">Contents</h2>
    {chapters.map(({ title, entries }) => (
      <section key={title}>
        <h3>{title}</h3>
        <ul>
          {entries.map(({ title: name, href, note }) => (
            <li key={href}>
              <OffSiteLink href={href}>{name}</OffSiteLink>
              <span className={styles.leader} aria-hidden="true" />
              <span className={styles.note}>{note}</span>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </nav>
)

/** The home page as a clothbound book, lying open and flat: a letter, then the contents. */
const Hardback = (): React.JSX.Element => (
  <div className={styles.book}>
    <PageBlock />
    <span className={styles.ribbon} aria-hidden="true" />
    <div className={styles.left}>
      <Letter />
      <Elsewhere />
    </div>
    <div className={styles.right}>
      <Contents />
    </div>
  </div>
)

export default Hardback
