import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { askAgain } from './askAgain'

const lost = new Error('Loading chunk 6954 failed.')

/** A runtime that loses a piece so many times before it arrives. */
const losing = (times: number) => {
  const fetching = vi.fn(async (chunkId: string) => {
    if (fetching.mock.calls.length <= times) throw lost
    return `piece ${chunkId}`
  })
  const runtime = { e: fetching }
  askAgain(runtime)
  return { runtime, fetching }
}

describe('askAgain', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('hands over a piece that arrives at once', async () => {
    const { runtime, fetching } = losing(0)

    await expect(runtime.e('6954')).resolves.toBe('piece 6954')
    expect(fetching).toHaveBeenCalledOnce()
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('asks again for a piece that did not arrive, and says so', async () => {
    const { runtime, fetching } = losing(1)

    const piece = runtime.e('6954')
    await vi.advanceTimersByTimeAsync(500)

    await expect(piece).resolves.toBe('piece 6954')
    expect(fetching).toHaveBeenCalledTimes(2)
    expect(console.warn).toHaveBeenCalledWith(expect.any(String), lost)
  })

  it('gives up after the third time, with what went wrong', async () => {
    const { runtime, fetching } = losing(3)

    const outcome = runtime.e('6954').catch((error: unknown) => error)
    await vi.advanceTimersByTimeAsync(3000)

    await expect(outcome).resolves.toBe(lost)
    expect(fetching).toHaveBeenCalledTimes(3)
  })

  it('waits for the network before it asks again', async () => {
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    const { runtime, fetching } = losing(1)

    const piece = runtime.e('6954')
    await vi.advanceTimersByTimeAsync(10_000)
    expect(fetching).toHaveBeenCalledOnce()

    online.mockReturnValue(true)
    window.dispatchEvent(new Event('online'))
    await vi.advanceTimersByTimeAsync(500)

    await expect(piece).resolves.toBe('piece 6954')
  })

  it('asks again after a while when the browser never says the network is back', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    const { runtime } = losing(1)

    const piece = runtime.e('6954')
    await vi.advanceTimersByTimeAsync(30_500)

    await expect(piece).resolves.toBe('piece 6954')
  }, 1000)
})
