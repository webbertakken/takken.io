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
  const [measured, setMeasured] = useState({ width: 2000, height: 1200 })

  const open = () => setIsOpen(true)
  const close = () => setIsOpen(false)

  // The enlarged picture is the largest one that the build made, whose size the build knows.
  const largest = typeof img === 'string' ? undefined : img.src?.images?.slice(-1)[0]
  const originalSrc =
    typeof img === 'string' ? img : largest?.path || img.src?.src || img.src || img
  const builtWidth = largest?.width
  const builtHeight = largest?.height

  // One of which no size is known, as in development, is measured once it is wanted.
  useEffect(() => {
    if (!isOpen || (builtWidth && builtHeight)) return
    const image = new Image()
    image.onload = () => {
      setMeasured({ width: image.naturalWidth, height: image.naturalHeight })
    }
    image.src = originalSrc
  }, [isOpen, originalSrc, builtWidth, builtHeight])

  const width = builtWidth || measured.width
  const height = builtHeight || measured.height
  const aspectRatio = width / height
  const reverseAspectRatio = height / width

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

      <div className="flex flex-col pb-8">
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
            'group cursor-zoom-in leading-[0] rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink',
            // What the picture says over itself, as that it did not load. With no height of a line
            // its words would lie on top of each other, and white words need a dark ground.
            '[&_svg+div]:h-auto! [&_svg+div]:rounded-lg [&_svg+div]:bg-black/75 [&_svg+div]:p-2 [&_svg+div]:leading-normal',
          )}
        >
          {/* A picture that is not drawn has no name of its own. */}
          <span className="sr-only group-has-[img]:hidden">{alt}</span>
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
        </div>
        {/* Beside the button: a link in it is then a link of its own, for a key as for a pointer. */}
        {source && (
          <sup>
            <sub>{source}</sub>
          </sup>
        )}
      </div>
    </>
  )
}

export default IdealImageWrapper
