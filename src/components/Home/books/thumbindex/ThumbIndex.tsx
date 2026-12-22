import type { MouseEvent, ReactNode } from 'react'
import React from 'react'
import { FaArrowRight } from 'react-icons/fa6'
import Elsewhere from '../../BookSpread/Elsewhere'
import BookFace from '../shared/BookFace'
import OffSiteLink from '../shared/OffSiteLink'
import Portrait from '../shared/Portrait'
import type { Chapter } from './content'
import { chapters } from './content'
import styles from './ThumbIndex.module.css'
import { useOpenSpread } from './useOpenSpread'

const ids: ReadonlyArray<string> = ['hello', ...chapters.map(({ id }) => id)]
const tabs = ['Hello', ...chapters.map(({ tab }) => tab)]

/** The width from which the book lies open and its pages turn. Below it, pages follow each other. */
const OPENS_AT = '(width >= 62rem)'

type Turn = (event: MouseEvent, spread: number) => void

const Hello = (): React.JSX.Element => (
  <div className={`${styles.page} ${styles.verso} ${styles.hello}`} id="hello">
    <h1>Hi, I'm Webber.</h1>
    <p className={styles.lead}>
      I'm a techie from Holland, still learning. I like to dig into a subject until I can put it
      simply.
    </p>
    <div className={styles.aside}>
      <Portrait className={styles.portrait} sizes="8rem" />
      <p>
        Leaf through what came of it. All of it is free. If something is unclear or wrong, please{' '}
        <a href="mailto:webber@takken.io">tell me</a>. That's usually where the next chapter starts.
      </p>
    </div>
    <Elsewhere />
  </div>
)

const Contents = ({ onTurn }: { onTurn: Turn }): React.JSX.Element => (
  <nav className={`${styles.page} ${styles.recto} ${styles.contents}`} aria-label="Contents">
    {chapters.map(({ id, title, entries }, index) => (
      <section key={id} data-chapter={id}>
        <h2>
          <a href={`#${id}`} onClick={(event) => onTurn(event, index + 1)}>
            {title}
            <FaArrowRight aria-hidden="true" />
          </a>
        </h2>
        <ul>
          {entries.map((entry) => (
            <li key={entry.href}>
              <OffSiteLink href={entry.href}>{entry.title}</OffSiteLink>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </nav>
)

const Opener = ({ chapter }: { chapter: Chapter }): React.JSX.Element => (
  <div className={`${styles.page} ${styles.verso} ${styles.opener}`} id={chapter.id}>
    <h2>{chapter.title}</h2>
    <p>{chapter.intro}</p>
  </div>
)

const Drawing = ({ chapter }: { chapter: Chapter }): React.JSX.Element => (
  <OffSiteLink href={chapter.entries[0].href} className={styles.drawing}>
    <img
      src="/images/home/iceberg-600.webp"
      srcSet="/images/home/iceberg-600.webp 600w, /images/home/iceberg-1200.webp 1200w"
      sizes="(width >= 62rem) 34rem, 100vw"
      width={600}
      height={750}
      loading="lazy"
      alt="Iceberg of disconnect: social burnout above the waterline, its quieter causes below"
    />
  </OffSiteLink>
)

const Entries = ({
  chapter,
  children,
}: {
  chapter: Chapter
  children?: ReactNode
}): React.JSX.Element => (
  <div className={`${styles.page} ${styles.recto} ${styles.entries}`} data-chapter={chapter.id}>
    {chapter.id === 'drew' ? (
      <Drawing chapter={chapter} />
    ) : (
      <ul>
        {chapter.entries.map(({ title, href, text }) => (
          <li key={href}>
            <OffSiteLink href={href}>{title}</OffSiteLink>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    )}
    {children}
  </div>
)

/**
 * The home page as a book with a thumb index. Each leaf carries the right-hand page of one spread
 * and, on its back, the left-hand page of the next; opening a chapter turns the leaves before it.
 */
const ThumbIndex = (): React.JSX.Element => {
  const [open, setOpen] = useOpenSpread(ids)

  const turn: Turn = (event, spread) => {
    if (!matchMedia(OPENS_AT).matches) return
    event.preventDefault()
    setOpen(spread)
  }

  return (
    <div className={styles.book}>
      <BookFace
        family="Fira Sans"
        files={{ 400: 'fira-sans-400.woff2', 800: 'fira-sans-800.woff2' }}
      />
      <div className={styles.pages}>
        <div className={styles.fixed} data-side="left" data-shown={open === 0}>
          <Hello />
        </div>
        {chapters.map((chapter, index) => (
          <div
            key={chapter.id}
            className={styles.leaf}
            data-turned={open > index}
            style={
              { '--rest': chapters.length - index, '--turned': index + 1 } as React.CSSProperties
            }
          >
            <div className={styles.front} data-shown={open === index}>
              {index === 0 ? <Contents onTurn={turn} /> : <Entries chapter={chapters[index - 1]} />}
            </div>
            <div className={styles.back} data-shown={open === index + 1} data-chapter={chapter.id}>
              <Opener chapter={chapter} />
            </div>
          </div>
        ))}
        <div className={styles.fixed} data-side="right" data-shown={open === chapters.length}>
          <Entries chapter={chapters[chapters.length - 1]} />
        </div>
      </div>
      <nav className={styles.tabs} aria-label="Chapters">
        {tabs.map((tab, index) => (
          <a
            key={tab}
            href={`#${ids[index]}`}
            data-chapter={ids[index]}
            aria-current={open === index ? 'true' : undefined}
            onClick={(event) => turn(event, index)}
          >
            {tab}
          </a>
        ))}
      </nav>
    </div>
  )
}

export default ThumbIndex
