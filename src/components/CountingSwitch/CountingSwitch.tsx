import { Visits } from '@site/src/domain/visits/Visits'
import React, { useEffect, useState } from 'react'

type State = 'asking' | 'unknown' | 'on' | 'off'

const words: Record<State, string> = {
  asking: 'One moment…',
  unknown: 'Visits are not counted here.',
  on: 'This browser is counted.',
  off: 'This browser is not counted.',
}

/** Whether this browser is counted, with the switch that changes it. */
const CountingSwitch = (): React.JSX.Element => {
  const [state, setState] = useState<State>('asking')
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    void Visits.isOn().then((isOn) => setState(isOn === null ? 'unknown' : isOn ? 'on' : 'off'))
  }, [])

  const isOn = state === 'on'
  const turn = async (): Promise<void> => {
    const to = isOn ? 'off' : 'on'
    const isDone = await Visits.turn(to)
    setHasFailed(!isDone)
    if (isDone) setState(to)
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
          disabled={state === 'asking' || state === 'unknown'}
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
        {hasFailed ? 'That did not work. Please try again.' : words[state]}
      </p>
    </div>
  )
}

export default CountingSwitch
