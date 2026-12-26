import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const isOn = vi.fn<() => Promise<boolean | null>>()
const turn = vi.fn<(to: 'on' | 'off') => Promise<boolean>>()

vi.mock('@site/src/domain/visits/Visits', () => ({
  Visits: { isOn: () => isOn(), turn: (to: 'on' | 'off') => turn(to) },
}))

import CountingSwitch from './CountingSwitch'

const theSwitch = () => screen.getByRole('switch', { name: 'Count this browser' })

describe('CountingSwitch', () => {
  beforeEach(() => {
    isOn.mockResolvedValue(true)
    turn.mockReset().mockResolvedValue(true)
  })

  it('turns the counting off, and on again', async () => {
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())
    await screen.findByText('This browser is not counted.')
    expect(turn).toHaveBeenLastCalledWith('off')
    expect(theSwitch()).not.toBeChecked()

    fireEvent.click(theSwitch())
    await screen.findByText('This browser is counted.')
    expect(turn).toHaveBeenLastCalledWith('on')
  })

  it('stays as it was when the server does not answer, and says so', async () => {
    turn.mockResolvedValue(false)
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())

    await screen.findByText('That did not work. Please try again.')
    expect(theSwitch()).toBeChecked()
  })

  it('cannot be used where nothing is counted', async () => {
    isOn.mockResolvedValue(null)
    render(<CountingSwitch />)

    await screen.findByText('Visits are not counted here.')
    expect(theSwitch()).toBeDisabled()
  })
})
