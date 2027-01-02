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

/** Yet no picture comes of them: as with a picture that a browser or a blocker refuses to draw. */
class Undrawable {
  onerror: (() => void) | undefined
  set src(url: string) {
    if (url) queueMicrotask(() => this.onerror?.())
  }
}

describe('a picture that does not draw', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('says so, and offers to try again', async () => {
    vi.stubGlobal('XMLHttpRequest', Arriving)
    vi.stubGlobal('Image', Undrawable)

    renderWithProviders(<IdealImageWrapper img={img} alt="A sketch" />)

    expect(await screen.findByText('Error. Click to reload')).toBeInTheDocument()
  })
})
