import { fireEvent, render, screen, waitFor } from '@testing-library/react'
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

  it('believes how it stands now over an answer that never came', async () => {
    turn.mockResolvedValue(false)
    standing.mockResolvedValueOnce('on').mockResolvedValue('off')
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())

    await screen.findByText('This browser is not counted.')
    expect(theSwitch()).not.toBeChecked()
  })

  it('claims nothing about a choice when it cannot find out how it stands', async () => {
    turn.mockResolvedValue(false)
    standing.mockResolvedValueOnce('on').mockResolvedValue('not known')
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())

    const status = await screen.findByText(/could not find out/)
    expect(status).toHaveTextContent(/^We could not find out whether this browser is counted\.$/)
  })

  it('takes one choice at a time', async () => {
    const answers: ((isDone: boolean) => void)[] = []
    turn.mockImplementation(() => new Promise((answer) => answers.push(answer)))
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())
    fireEvent.click(theSwitch())
    expect(turn).toHaveBeenCalledTimes(1)

    answers[0]?.(true)
    await screen.findByText('This browser is not counted.')
    fireEvent.click(theSwitch())
    expect(turn).toHaveBeenLastCalledWith('on')
  })

  it('takes no other choice while it finds out what became of one', async () => {
    const answers: ((stands: Standing) => void)[] = []
    turn.mockResolvedValue(false)
    standing
      .mockResolvedValueOnce('on')
      .mockImplementation(() => new Promise((answer) => answers.push(answer)))
    render(<CountingSwitch />)
    await screen.findByText('This browser is counted.')

    fireEvent.click(theSwitch())
    await waitFor(() => expect(answers).toHaveLength(1))
    fireEvent.click(theSwitch())
    expect(turn).toHaveBeenCalledTimes(1)

    answers[0]?.('off')
    await screen.findByText('This browser is not counted.')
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
