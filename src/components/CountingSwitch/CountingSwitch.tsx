import { type Standing, Visits } from '@site/src/domain/visits/Visits'
import React, { useCallback, useEffect, useRef, useState } from 'react'

type State = Standing | 'asking'

const words: Record<State, string> = {
  asking: 'One moment…',
  'not here': 'Visits are not counted here.',
  'not known': 'We could not find out whether this browser is counted.',
  on: 'This browser is counted.',
  off: 'This browser is not counted.',
}

/** Whether this browser is counted, with the switch that changes it. */
const CountingSwitch = (): React.JSX.Element => {
  const [state, setState] = useState<State>('asking')
  const [hasFailed, setHasFailed] = useState(false)
  /** One choice at a time, or a late answer to the first would be shown over the second. */
  const isTurning = useRef(false)

  const ask = useCallback(async (): Promise<void> => {
    setState('asking')
    setState(await Visits.standing())
  }, [])

  useEffect(() => void ask(), [ask])

  const isOn = state === 'on'
  const turn = async (): Promise<void> => {
    if (isTurning.current) return
    isTurning.current = true

    const to = isOn ? 'off' : 'on'
    const stands = (await Visits.turn(to)) ? to : await Visits.standing()
    setState(stands)
    setHasFailed(stands !== to && stands !== 'not known')
    isTurning.current = false
  }

  return (
    <div className="mt-6 rounded-lg border-2 border-solid border-gray-200 p-5 dark:border-gray-700">
      <div className="flex items-center justify-between gap-4">
        <span id="counting-switch" className="font-semibold text-gray-900 dark:text-white">
          Count this browser
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={isOn}
          aria-labelledby="counting-switch"
          disabled={state !== 'on' && state !== 'off'}
          onClick={() => void turn()}
          className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-solid transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
            isOn
              ? 'border-pink-dark bg-pink-dark'
              : 'border-gray-500 bg-transparent dark:border-gray-400'
          }`}
        >
          <span
            aria-hidden
            className={`absolute top-0.5 block h-5 w-5 rounded-full transition-[left] motion-reduce:transition-none ${
              isOn ? 'left-[1.375rem] bg-white' : 'left-0.5 bg-gray-500 dark:bg-gray-400'
            }`}
          />
        </button>
      </div>
      <p role="status" className="mt-2 mb-0 text-sm text-gray-600 dark:text-gray-400">
        {hasFailed && 'Your choice was not kept. Does this browser allow cookies here? '}
        {words[state]}
      </p>
      {state === 'not known' && (
        <button
          type="button"
          onClick={() => void ask()}
          className="mt-3 cursor-pointer rounded-lg border border-solid border-gray-500 bg-transparent px-4 py-2 text-sm font-medium text-gray-900 dark:border-gray-400 dark:text-white"
        >
          Try again
        </button>
      )}
    </div>
  )
}

export default CountingSwitch
