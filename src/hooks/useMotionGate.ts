import { REDUCED_MOTION_QUERY } from '../utils/motion'
import { useMediaQuery } from './useMediaQuery'

// True unless the viewport is narrower than `narrowQuery` or the user prefers reduced motion.
export function useMotionGate(narrowQuery: string) {
  const narrow = useMediaQuery(narrowQuery)
  const reduce = useMediaQuery(REDUCED_MOTION_QUERY)
  return !narrow && !reduce
}
