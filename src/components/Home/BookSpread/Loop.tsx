import React from 'react'
import styles from './BookSpread.module.css'
import { Arrow, Curiosity, Essence, Interaction, Simplification } from './Doodles'

/** How Webber works, drawn as the loop it is: what others say back starts the next round. */
const Loop = (): React.JSX.Element => (
  <div className={styles.loop}>
    <ol aria-label="How I work">
      <li className={styles.curiosity}>
        <Curiosity />
        Curiosity
      </li>
      <li className={styles.essence}>
        <Essence />
        Essence
      </li>
      <li className={styles.simplification}>
        <Simplification />
        Simplification
      </li>
      <li className={styles.interaction}>
        <Interaction />
        Interaction
      </li>
    </ol>
    <Arrow className={styles.toEssence} />
    <Arrow className={styles.toSimplification} />
    <Arrow className={styles.toInteraction} />
    <Arrow className={styles.toCuriosity} />
  </div>
)

export default Loop
