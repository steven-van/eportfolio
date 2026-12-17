import { useEffect, useRef } from 'react'

// Calls `onUpdate` once, then again (rAF-throttled) on every scroll or resize, while `enabled`.
export function useRafScroll(onUpdate: () => void, enabled = true) {
  const latest = useRef(onUpdate)

  useEffect(() => {
    latest.current = onUpdate
  })

  useEffect(() => {
    if (!enabled) return
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        latest.current()
      })
    }
    latest.current()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [enabled])
}
