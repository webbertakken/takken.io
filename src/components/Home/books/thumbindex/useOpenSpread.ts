import { useEffect, useState } from 'react'

/** Which spread lies open. It follows the address bar, so a link can open the book at a chapter. */
export const useOpenSpread = (ids: ReadonlyArray<string>): [number, (spread: number) => void] => {
  const [spread, setSpread] = useState(0)

  useEffect(() => {
    const openFromAddress = () => setSpread(Math.max(0, ids.indexOf(location.hash.slice(1))))
    openFromAddress()
    addEventListener('hashchange', openFromAddress)
    return () => removeEventListener('hashchange', openFromAddress)
  }, [ids])

  const open = (next: number) => {
    setSpread(next)
    history.replaceState(history.state, '', next === 0 ? location.pathname : `#${ids[next]}`)
  }

  return [spread, open]
}
