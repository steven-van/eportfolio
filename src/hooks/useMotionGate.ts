import { useLayoutEffect, useState } from 'react'

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

// True unless the viewport is narrower than `narrowQuery` or the user prefers reduced motion.
export function useMotionGate(narrowQuery: string) {
  const [active, setActive] = useState(false)

  useLayoutEffect(() => {
    const narrow = window.matchMedia(narrowQuery)
    const reduce = window.matchMedia(REDUCE_QUERY)
    const update = () => setActive(!narrow.matches && !reduce.matches)
    update()
    narrow.addEventListener('change', update)
    reduce.addEventListener('change', update)
    return () => {
      narrow.removeEventListener('change', update)
      reduce.removeEventListener('change', update)
    }
  }, [narrowQuery])

  return active
}
