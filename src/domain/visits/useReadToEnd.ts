import { type RefObject, useEffect, useRef } from 'react'

/** Nobody has read a post sooner, however short it is. */
const SECONDS = 30

/** Put the ref at the end of a text. It calls back once that was in sight, after half a minute. */
export const useReadToEnd = (onRead: () => void): RefObject<HTMLDivElement | null> => {
  const end = useRef<HTMLDivElement>(null)
  const callback = useRef(onRead)
  callback.current = onRead

  useEffect(() => {
    if (!end.current) return undefined
    const opened = performance.now()
    let timer: ReturnType<typeof setTimeout> | undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const left = SECONDS * 1000 - (performance.now() - opened)
      timer = setTimeout(() => callback.current(), Math.max(0, left))
    })
    observer.observe(end.current)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return end
}
