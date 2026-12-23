import React from 'react'
import styles from './BookSpread.module.css'

/** The circle runs through the middle of the four drawings, which stand 168 units apart. */
const RADIUS = 118.8

const HEAD_LENGTH = 6.5
const HEAD_HALF_WIDTH = 6

/** A point at an angle in degrees, clockwise from the top of the circle. */
const point = (angle: number, radius = RADIUS): string => {
  const radians = (angle * Math.PI) / 180

  return `${(radius * Math.sin(radians)).toFixed(1)} ${(-radius * Math.cos(radians)).toFixed(1)}`
}

const line = (from: number, to: number): string =>
  `M${point(from)} A${RADIUS} ${RADIUS} 0 0 1 ${point(to)}`

const head = (tip: number): string =>
  `M${point(tip)} L${point(tip - HEAD_LENGTH, RADIUS - HEAD_HALF_WIDTH)} L${point(tip - HEAD_LENGTH, RADIUS + HEAD_HALF_WIDTH)} Z`

/** Where each arrow starts and ends. The ones at the sides leave room for the word above them. */
const arrows = [
  { from: -18, to: 19 },
  { from: 83, to: 112 },
  { from: 162, to: 199 },
  { from: 248, to: 276 },
] as const

/** The arrows of the loop, as arcs of one circle. */
const Circle = (): React.JSX.Element => (
  <svg className={styles.circle} viewBox="-126 -126 252 252" aria-hidden="true" data-circle="">
    {arrows.map(({ from, to }) => (
      <g key={from}>
        <path className={styles.stroke} pathLength="1" d={line(from, to - HEAD_LENGTH + 1)} />
        <path className={styles.head} d={head(to)} />
      </g>
    ))}
  </svg>
)

export default Circle
