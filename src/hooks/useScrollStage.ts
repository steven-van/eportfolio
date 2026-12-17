import { useRef, useState, type CSSProperties } from 'react'
import { useMotionGate } from './useMotionGate'
import { useRafScroll } from './useRafScroll'

const NARROW_QUERY = '(max-width: 39.9375rem)'

export function useScrollStage<T extends HTMLElement>(count: number) {
  const ref = useRef<T>(null)
  const active = useMotionGate(NARROW_QUERY) && count >= 2
  const [progress, setProgress] = useState(0)

  useRafScroll(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    const total = rect.height - vh
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
    setProgress(p * (count - 1))
  }, active)

  return { ref, active, progress }
}

// The crossfade + drift applied to a pin-stage item at index i, centred on i === progress.
export function stageItemStyle(active: boolean, progress: number, i: number): CSSProperties {
  if (!active) return {}
  const distance = Math.abs(progress - i)
  return { opacity: Math.max(0, 1 - distance * 1.6), transform: `translateY(${(progress - i) * 28}px)` }
}

// The one-time reveal applied to a stacked pin-stage item at index i: it rises into place
// as the timeline reaches it, then stays put while later items stack below it.
export function stackItemStyle(active: boolean, progress: number, i: number): CSSProperties {
  if (!active) return {}
  const t = Math.min(1, Math.max(0, progress - (i - 0.5)))
  return { opacity: t, transform: `translateY(${(1 - t) * 16}px)` }
}
