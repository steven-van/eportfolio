import { useEffect, useRef, useState, type CSSProperties } from 'react'

const CURTAIN_COLUMNS = 28
const CURTAIN_ROWS = 14
const TOTAL_CELLS = CURTAIN_COLUMNS * CURTAIN_ROWS
const NOISE = 0.35
const FRONT_DURATION_MS = 750
const CLEAR_LAG_MS = 200
// Fire once the section's top edge reaches 65% down the viewport - mirrors the
// old scroll-linked trigger point via a shrunk-bottom intersection root.
const TRIGGER_ROOT_MARGIN = '0px 0px -35% 0px'

type ThresholdCell = { index: number; threshold: number }

function buildSortedThresholds(): ThresholdCell[] {
  const cells: ThresholdCell[] = []
  for (let i = 0; i < TOTAL_CELLS; i++) {
    const row = Math.floor(i / CURTAIN_COLUMNS)
    const ordered = row / (CURTAIN_ROWS - 1)
    const noise = Math.random()
    cells.push({ index: i, threshold: ordered * (1 - NOISE) + noise * NOISE })
  }
  return cells.sort((a, b) => a.threshold - b.threshold)
}

function countAtOrBelow(sorted: ThresholdCell[], limit: number) {
  let lo = 0
  let hi = sorted.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (sorted[mid].threshold <= limit) lo = mid + 1
    else hi = mid
  }
  return lo
}

function shouldShowCurtain() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function SectionCurtain() {
  const ref = useRef<HTMLDivElement>(null)
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [sorted] = useState(buildSortedThresholds)
  const [show] = useState(shouldShowCurtain)

  useEffect(() => {
    const el = ref.current
    if (!el || !show) return

    const frontPtr = { current: 0 }
    const clearPtr = { current: 0 }
    let rafId = 0
    let startTime = 0

    function paint(elapsed: number) {
      const frontP = Math.min(1, elapsed / FRONT_DURATION_MS)
      const clearP = Math.min(1, Math.max(0, (elapsed - CLEAR_LAG_MS) / FRONT_DURATION_MS))
      const frontCount = countAtOrBelow(sorted, frontP)
      const clearCount = countAtOrBelow(sorted, clearP)

      // One-shot playback: both counts only grow, so cells only ever go
      // untouched -> blue -> clear, never back.
      while (frontPtr.current < frontCount) {
        const cell = cellRefs.current[sorted[frontPtr.current].index]
        if (cell) cell.dataset.state = 'blue'
        frontPtr.current++
      }
      while (clearPtr.current < clearCount) {
        const cell = cellRefs.current[sorted[clearPtr.current].index]
        if (cell) cell.dataset.state = 'clear'
        clearPtr.current++
      }

      if (clearP < 1) rafId = requestAnimationFrame(step)
    }

    function step(now: number) {
      if (!startTime) startTime = now
      paint(now - startTime)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        rafId = requestAnimationFrame(step)
      },
      { threshold: 0, rootMargin: TRIGGER_ROOT_MARGIN },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [show, sorted])

  if (!show) return null

  return (
    <div
      ref={ref}
      className="section-curtain"
      aria-hidden="true"
      style={{ '--curtain-cols': CURTAIN_COLUMNS, '--curtain-rows': CURTAIN_ROWS } as CSSProperties}
    >
      {Array.from({ length: TOTAL_CELLS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            cellRefs.current[i] = el
          }}
          className="section-curtain__px"
        />
      ))}
    </div>
  )
}
