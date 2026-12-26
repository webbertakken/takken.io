import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Standing } from '../../domain/visits/Visits'

const standing = vi.fn<() => Promise<Standing>>()
const turn = vi.fn<(to: 'on' | 'off') => Promise<boolean>>()

vi.mock('@site/src/domain/visits/Visits', () => ({
  Visits: { standing: () => standing(), turn: (to: 'on' | 'off') => turn(to) },
}))

import CountingSwitch from './CountingSwitch'

const theSwitch = () => screen.getByRole('switch', { name: 'Count this browser' })

describe('CountingSwitch', () => {
  beforeEach(() => {
    standing.mockReset().mockResolvedValue('on')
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

  it('says that a choice was not kept, and how it stands now', async () => {
    turn.mockResolvedValue(false)
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())

    await screen.findByText(/^Your choice was not kept.*This browser is counted\.$/)
    expect(theSwitch()).toBeChecked()
  })

  it('cannot be used where nothing is counted', async () => {
    standing.mockResolvedValue('not here')
    render(<CountingSwitch />)

    await screen.findByText('Visits are not counted here.')
    expect(theSwitch()).toBeDisabled()
  })

  it('asks again when it could not find out', async () => {
    standing.mockResolvedValueOnce('not known')
    render(<CountingSwitch />)
    await screen.findByText('We could not find out whether this browser is counted.')
    expect(theSwitch()).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))

    await screen.findByText('This browser is counted.')
    expect(theSwitch()).toBeEnabled()
  })
})
