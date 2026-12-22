import React from 'react'
import styles from './BookSpread.module.css'
import Loop from './Loop'

/** The left-hand page: who Webber is, and how everything in the book comes about. */
const Introduction = (): React.JSX.Element => (
  <article className={styles.introduction}>
    <header>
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
    </header>
    <Loop />
    <p>
      If something is unclear or wrong, please <a href="mailto:webber@takken.io">tell me</a>. That's
      usually where the next round starts.
    </p>
  </article>
)

export default Introduction
