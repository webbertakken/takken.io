import Modal from '@site/src/components/Modal/Modal'
import IdealImage from '@theme-original/IdealImage'
import cx from 'clsx'
import React, { useState, useEffect } from 'react'

/**
 * What a picture that is not drawn says over itself, as "Click to load" or that it failed. It is
 * the box that follows the empty frame, and a press is then for the picture and enlarges nothing.
 */
const SAYS_SO = 'svg + div'

interface IdealImageWrapperProps extends React.ComponentProps<typeof IdealImage> {
  source?: React.JSX.Element
  noPadding?: boolean
}

const IdealImageWrapper: React.FC<IdealImageWrapperProps> = ({
  source,
  className,
  img,
  noPadding,
  alt,
  ...rest
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [originalDimensions, setOriginalDimensions] = useState({ width: 2000, height: 1200 })

  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  // Extract the original source for high-res modal display
  // Use the largest available image from IdealImage's images array
  const originalSrc =
    typeof img === 'string'
      ? img
      : img.src?.images?.slice(-1)[0]?.path || img.src?.src || img.src || img

  // Load original image to get true dimensions for modal aspect ratio
  useEffect(() => {
    const image = new Image()
    image.onload = () => {
      setOriginalDimensions({ width: image.naturalWidth, height: image.naturalHeight })
    }
    image.src = originalSrc
  }, [originalSrc])

  // Use original dimensions for modal aspect ratio calculations
  const aspectRatio = originalDimensions.width / originalDimensions.height
  const reverseAspectRatio = originalDimensions.height / originalDimensions.width

  return (
    <>
      {isOpen && (
        <Modal onCloseRequested={close}>
          <div onClick={close} className="flex flex-col cursor-zoom-out">
            {/*<div>⏮️</div>*/}
            <img
              style={{
                // 50px is the minimum margin and border of the modal
                // 40px is space for attribution (source prop)
                width: `min(100vw - 50px, (100vh - 50px - 40px) * ${aspectRatio})`,
                height: `min(100vh - 50px - 40px, (100vw - 50px) * ${reverseAspectRatio})`,
                // 🔥🐶🔥 this is fine: solve aspect ratio pixel rounding sometimes causing overflow
                overflow: 'hidden',
              }}
              src={originalSrc}
              alt={alt}
              {...rest}
            />
            {source && (
              <sup className="p-2">
                <sub>{source}</sub>
              </sup>
            )}
            {/*<div>⏭️</div>*/}
          </div>
        </Modal>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (!event.currentTarget.querySelector(SAYS_SO)) open()
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          // A key presses what a pointer would: what the picture says, or else the picture.
          const said = event.currentTarget.querySelector<HTMLElement>(SAYS_SO)
          ;(said ?? event.currentTarget).click()
        }}
        className={cx(
          'cursor-zoom-in leading-[0] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink',
          // What the picture says over itself, as that it did not load. With no height of a line its
          // words would lie on top of each other, and white words need a dark ground.
          '[&_svg+div]:h-auto! [&_svg+div]:rounded-lg [&_svg+div]:bg-black/75 [&_svg+div]:p-2 [&_svg+div]:leading-normal',
        )}
      >
        <div className="flex flex-col pb-8">
          {/*
            Its other loader asks for each picture twice, and catches nothing of the second time: a
            picture that did not draw was an error that nothing caught, and stayed a blank box.
          */}
          <IdealImage
            img={img}
            alt={alt}
            loader="image"
            {...rest}
            className={cx(className, { 'pb-8': !noPadding })}
          />
          {source && (
            <sup>
              <sub>{source}</sub>
            </sup>
          )}
        </div>
      </div>
    </>
  )
}

export default IdealImageWrapper
