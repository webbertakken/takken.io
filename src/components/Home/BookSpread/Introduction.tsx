import React from 'react'
import styles from './BookSpread.module.css'
import Loop from './Loop'

/** The left-hand page: who Webber is, how he learns, and how to reach him. */
const Introduction = (): React.JSX.Element => (
  <article className={styles.introduction}>
    <h1>
      Hi, I'm Webber.
      <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.underline} d="M3 8C60 2 118 3 170 5s88 2 127-2" />
      </svg>
    </h1>
    <p>I'm a techie from Holland who's curious about many things and always still learning.</p>
    <div className={`${styles.print} ${styles.portrait}`}>
      <img
        src="/images/home/webber-384.webp"
        srcSet="/images/home/webber-192.webp 192w, /images/home/webber-384.webp 384w, /images/home/webber-576.webp 576w"
        sizes="8.75rem"
        width={384}
        height={384}
        alt="Portrait of Webber Takken, smiling, in a peach T-shirt"
        fetchPriority="high"
      />
    </div>
    <p id="process" className={styles.process}>
      My usual process:
    </p>
    <Loop labelledBy="process" />
    <p className={styles.closing}>
      On this site I share some of the things I've learned.
      <br />
      I'm always open to your input, feel free to contact me.
    </p>
  </article>
)

export default Introduction
