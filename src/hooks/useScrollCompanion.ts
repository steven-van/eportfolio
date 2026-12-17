import { useEffect, useRef, useState } from 'react'
import { useMotionGate } from './useMotionGate'
import { useRafScroll } from './useRafScroll'

const NARROW_QUERY = '(max-width: 74.9375rem)'
const DEFAULT_NAV_HEIGHT = '64px'

// Drives the ScrollCat companion: overall scroll progress for its vertical drift, and which of
// the given section headings currently occupies the reading band just under the nav, for its
// landing spot.
export function useScrollCompanion(headingIds: string[]) {
  const active = useMotionGate(NARROW_QUERY)
  const [progress, setProgress] = useState(0)
  const [activeIndex, setActiveIndex] = useState(-1)
  const intersecting = useRef<boolean[]>([])

  useRafScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
  }, active)

  useEffect(() => {
    if (!active) return
    intersecting.current = headingIds.map(() => false)
    const sections = headingIds.map((id) => document.getElementById(id)?.closest('section') ?? null)
    const navHeight =
      getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim() || DEFAULT_NAV_HEIGHT

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = sections.indexOf(entry.target as HTMLElement)
          if (i !== -1) intersecting.current[i] = entry.isIntersecting
        }
        setActiveIndex(intersecting.current.lastIndexOf(true))
      },
      { rootMargin: `-${navHeight} 0px -85% 0px`, threshold: 0 },
    )
    for (const section of sections) {
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [headingIds, active])

  return { active, progress, activeIndex }
}
