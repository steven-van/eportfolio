import { useMediaQuery } from './useMediaQuery'

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)'

// True unless the viewport is narrower than `narrowQuery` or the user prefers reduced motion.
export function useMotionGate(narrowQuery: string) {
  const narrow = useMediaQuery(narrowQuery)
  const reduce = useMediaQuery(REDUCE_QUERY)
  return !narrow && !reduce
}
