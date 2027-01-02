import { fireEvent } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders, screen } from '../../test/test-utils'
import IdealImageWrapper from './index'

// The picture is drawn by the component that the site is built with, not by its stand-in.
vi.mock('@theme-original/IdealImage', async () => ({
  default: (await import('@docusaurus/plugin-ideal-image/lib/theme/IdealImage/index.js')).default,
}))

/** A build turns a picture into this, in sizes of its own. */
const img = {
  preSrc: 'data:image/png;base64,',
  src: {
    src: '/sketch.png',
    width: 256,
    height: 320,
    images: [{ path: '/sketch.png', width: 256, height: 320 }],
  },
} as ComponentProps<typeof IdealImageWrapper>['img']

/** The bytes of every picture arrive. */
class Arriving {
  status = 200
  response = 'bytes'
  onload = () => {}
  open = () => {}
  abort = () => {}
  getAllResponseHeaders = () => ''
  send = () => queueMicrotask(() => this.onload())
}

/** Whether a picture comes of them: a browser or a blocker can refuse to draw one. */
let draws = false

class Picture {
  onload: (() => void) | undefined
  onerror: (() => void) | undefined
  set src(url: string) {
    if (url) queueMicrotask(() => (draws ? this.onload : this.onerror)?.())
  }
}

const failedPicture = async () => {
  vi.stubGlobal('XMLHttpRequest', Arriving)
  vi.stubGlobal('Image', Picture)
  renderWithProviders(<IdealImageWrapper img={img} alt="A sketch" />)
  return screen.findByText('Error. Click to reload')
}

describe('a picture that does not draw', () => {
  afterEach(() => {
    draws = false
    vi.unstubAllGlobals()
  })

  it('says so, and offers to try again', async () => {
    expect(await failedPicture()).toBeInTheDocument()
  })

  it('still says which picture it is', async () => {
    await failedPicture()

    expect(screen.getByRole('button', { name: /A sketch/ })).toBeInTheDocument()
  })

  it.each<[string, (message: HTMLElement) => void]>([
    ['a press on it', (message) => fireEvent.click(message)],
    ['Enter', () => fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' })],
  ])('is drawn after %s, and nothing is enlarged', async (_, press) => {
    const message = await failedPicture()
    draws = true

    press(message)

    expect(await screen.findByRole('img', { name: 'A sketch' })).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
