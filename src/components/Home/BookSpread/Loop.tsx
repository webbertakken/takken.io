import React from 'react'
import styles from './BookSpread.module.css'
import Circle from './Circle'
import { Exploring, Building, Sharing, Simplifying } from './Doodles'

/** How Webber learns, drawn as the loop it is: what others say back starts the next round. */
const Loop = ({ labelledBy }: { labelledBy: string }): React.JSX.Element => (
  <div className={styles.loop}>
    <ol aria-labelledby={labelledBy}>
      <li className={styles.exploring}>
        <Exploring />
        Exploring
      </li>
      <li className={styles.building}>
        <Building />
        Building
      </li>
      <li className={styles.simplifying}>
        <Simplifying />
        Simplifying
      </li>
      <li className={styles.sharing}>
        <Sharing />
        Sharing
      </li>
    </ol>
    <Circle />
  </div>
)

export default Loop
