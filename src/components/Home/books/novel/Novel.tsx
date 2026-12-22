import type { ReactNode } from 'react'
import React from 'react'
import BookFace from '../shared/BookFace'
import OffSiteLink from '../shared/OffSiteLink'
import Portrait from '../shared/Portrait'
import styles from './Novel.module.css'

/** A link in the running text, with a note on it in the outer margin of the page. */
const Noted = ({
  href,
  note,
  children,
}: {
  href: string
  note: string
  children: ReactNode
}): React.JSX.Element => (
  <span className={styles.noted}>
    <OffSiteLink href={href}>{children}</OffSiteLink>
    <small>{note}</small>
  </span>
)

const latest = [
  { title: 'Instruction sets', href: '/blog/instruction-sets', date: 'August 2026' },
  {
    title: 'The making of a model',
    href: '/blog/the-making-of-a-model-in-simple-words',
    date: 'April 2026',
  },
  {
    title: 'Surfacing ambiguities',
    href: '/blog/surfacing-ambiguities-and-hidden-assumptions',
    date: 'April 2026',
  },
]

const places = [
  { label: 'Email', href: 'mailto:webber@takken.io' },
  { label: 'GitHub', href: 'https://github.com/webbertakken' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/webbertakken/' },
  { label: 'X', href: 'https://x.com/webbertakken' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/webber' },
  { label: 'Twitch', href: 'https://twitch.tv/webbertakken' },
]

/** The home page as the opening of a novel: one short story, annotated in the margins. */
const Novel = (): React.JSX.Element => (
  <article className={styles.book}>
    <BookFace family="Vollkorn" files={{ '400 600': 'vollkorn.woff2' }} />
    <div className={`${styles.page} ${styles.left}`}>
      <h1>Hi, I'm Webber.</h1>
      <figure>
        <Portrait sizes="(width >= 62rem) 8rem, 9rem" />
        <figcaption>The author, still learning</figcaption>
      </figure>
      <p className={styles.opening}>
        It usually starts with a question. I'm a techie from Holland, and when something makes me
        curious, I keep digging until I can put it simply. If I can't, I haven't understood it yet.
      </p>
      <p>
        What I find ends up here. Often as{' '}
        <Noted href="/blog" note="lately on how coding agents work">
          writing
        </Noted>
        , sometimes as a{' '}
        <Noted href="/notes/visuals" note="like the iceberg of disconnect">
          drawing
        </Noted>
        . What I want to remember goes into my{' '}
        <Noted href="/notes/introduction" note="from Git and Rust to applied psychology">
          notes
        </Noted>
        , and what helped me grow became{' '}
        <Noted href="/mindset" note="eighteen concepts, from ikigai to flow">
          Mindset
        </Noted>
        .
      </p>
    </div>
    <div className={`${styles.page} ${styles.right}`}>
      <p>
        Some questions want to be built. That's how{' '}
        <Noted href="https://minis.gg" note="games to play with friends, in your browser">
          Minis.gg
        </Noted>{' '}
        began, and{' '}
        <Noted href="https://docs.nu" note="documents and diagrams, made together">
          docs.nu
        </Noted>
        , and{' '}
        <Noted href="https://webbertakken.github.io/citymap/" note="a repository, drawn as a city">
          citymap
        </Noted>
        . Another grew into a whole community,{' '}
        <Noted href="https://game.ci" note="open source builds for game engines">
          GameCI
        </Noted>
        . The small ones live under{' '}
        <Noted href="/tools" note="from dive logs to release notes">
          Tools
        </Noted>
        .
      </p>
      <p>
        All of it is free, and none of it is finished. Neither am I. If something is unclear or
        wrong, please <a href="mailto:webber@takken.io">tell me</a>. That's usually where the next
        chapter starts.
      </p>
      <p className={styles.signature}>Webber</p>
      <nav className={styles.latest} aria-labelledby="novel-latest">
        <h2 id="novel-latest">Latest chapters</h2>
        <ul>
          {latest.map(({ title, href, date }) => (
            <li key={href}>
              <OffSiteLink href={href}>{title}</OffSiteLink>
              <span>{date}</span>
            </li>
          ))}
        </ul>
      </nav>
      <ul className={styles.places} aria-label="Elsewhere">
        {places.map(({ label, href }) => (
          <li key={href}>
            <OffSiteLink href={href}>{label}</OffSiteLink>
          </li>
        ))}
      </ul>
    </div>
  </article>
)

export default Novel
