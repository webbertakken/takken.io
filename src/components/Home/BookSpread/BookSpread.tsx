import React from 'react'
import type { Chapter } from '../chapters'
import styles from './BookSpread.module.css'
import Contents from './Contents'
import Elsewhere from './Elsewhere'
import Introduction from './Introduction'
import PageBlock from './PageBlock'

/**
 * The home page as a clothbound book, lying open: how the work comes about on the left page, what
 * came of it on the right. On narrow screens the pages follow each other in one upright book.
 */
const BookSpread = ({ chapters }: { chapters: ReadonlyArray<Chapter> }): React.JSX.Element => (
  <div className={styles.book}>
    <PageBlock />
    <div className={styles.leftPage}>
      <Introduction />
      <Elsewhere />
    </div>
    <div className={styles.rightPage}>
      <Contents chapters={chapters} />
      <p className={styles.free}>All of it is free. Help yourself.</p>
    </div>
    <span className={styles.ribbonTail} aria-hidden="true" />
  </div>
)

export default BookSpread
