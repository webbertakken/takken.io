import { act, fireEvent } from '@testing-library/react'
import type { ComponentProps } from 'react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { renderWithProviders, screen } from '../../test/test-utils'
import IdealImageWrapper from './index'

type Img = ComponentProps<typeof IdealImageWrapper>['img']

// A stylesheet hides the second copy of the name while a picture is drawn, and jsdom has none.
const picture = () => screen.getByRole('button', { name: /A sketch/ })
const enlarge = () => fireEvent.click(picture())
const enlargedImage = () => screen.getByRole('dialog').querySelector('img') as HTMLImageElement

describe('IdealImageWrapper', () => {
  beforeAll(() => {
    HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
      this.open = true
    }
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('is reachable with the keyboard', () => {
    renderWithProviders(<IdealImageWrapper img="/sketch.png" alt="A sketch" />)

    expect(picture()).toHaveAttribute('tabindex', '0')
  })

  it.each(['Enter', ' '])('opens the enlarged image on %j', (key) => {
    renderWithProviders(<IdealImageWrapper img="/sketch.png" alt="A sketch" />)

    fireEvent.keyDown(picture(), { key })

    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('ignores other keys', () => {
    renderWithProviders(<IdealImageWrapper img="/sketch.png" alt="A sketch" />)

    fireEvent.keyDown(picture(), { key: 'a' })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('styles the inline image with the given class, not the enlarged one', () => {
    renderWithProviders(
      <IdealImageWrapper img="/sketch.png" alt="A sketch" className="rounded-lg" />,
    )

    enlarge()

    expect(picture().querySelector('img')).toHaveClass('rounded-lg')
    expect(enlargedImage()).not.toHaveClass('rounded-lg')
  })

  it('closes the enlarged image when it is clicked', () => {
    renderWithProviders(<IdealImageWrapper img="/sketch.png" alt="A sketch" />)
    enlarge()

    fireEvent.click(enlargedImage())

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('shows the source both inline and when enlarged', () => {
    renderWithProviders(
      <IdealImageWrapper img="/sketch.png" alt="A sketch" source={<span>By Webber</span>} />,
    )
    enlarge()

    expect(screen.getAllByText('By Webber')).toHaveLength(2)
  })

  it.each<[string, Img, string]>([
    [
      'the largest generated size',
      { src: { src: '/small.png', images: [{ path: '/small.png' }, { path: '/large.png' }] } },
      '/large.png',
    ],
    ['the source of an unsized image', { src: { src: '/single.png' } }, '/single.png'],
    ['a plain source string', { src: '/plain.png' } as unknown as Img, '/plain.png'],
  ])('enlarges %s', (_, img, expected) => {
    renderWithProviders(<IdealImageWrapper img={img} alt="A sketch" />)
    enlarge()

    expect(enlargedImage()).toHaveAttribute('src', expected)
  })

  /** Every picture that is asked for, to be measured. */
  const askedFor = () => {
    const asked: Array<{ onload: () => void }> = []
    vi.stubGlobal(
      'Image',
      class {
        naturalWidth = 400
        naturalHeight = 500
        onload = () => {}
        set src(_: string) {
          asked.push(this)
        }
      },
    )
    return asked
  }

  const shape = {
    width: 'min(-50px + 100vw, -72px + 80vh)',
    height: 'min(-90px + 100vh, -62.5px + 125vw)',
  }

  it('measures a picture of unknown size once it is enlarged, and not before', () => {
    const asked = askedFor()
    renderWithProviders(<IdealImageWrapper img="/sketch.png" alt="A sketch" />)
    expect(asked).toHaveLength(0)

    enlarge()
    act(() => asked.forEach((image) => image.onload()))

    expect(asked).toHaveLength(1)
    expect(enlargedImage().style.width).toBe(shape.width)
    expect(enlargedImage().style.height).toBe(shape.height)
  })

  it('shapes the enlarged picture by what the build says of it, and asks for nothing', () => {
    const asked = askedFor()
    const built = { src: { images: [{ path: '/large.png', width: 400, height: 500 }] } }
    renderWithProviders(<IdealImageWrapper img={built as unknown as Img} alt="A sketch" />)

    enlarge()

    expect(asked).toHaveLength(0)
    expect(enlargedImage().style.width).toBe(shape.width)
    expect(enlargedImage().style.height).toBe(shape.height)
  })

  it('leaves a link of the source to itself, by key and by pointer', () => {
    renderWithProviders(
      <IdealImageWrapper img="/sketch.png" alt="A sketch" source={<a href="#licence">CC BY</a>} />,
    )
    const link = screen.getByRole('link', { name: 'CC BY' })

    const isLeft = fireEvent.keyDown(link, { key: 'Enter' })
    fireEvent.click(link)

    expect(picture()).not.toContainElement(link)
    expect(isLeft).toBe(true)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
