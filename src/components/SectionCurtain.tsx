import { useRef, useState, type CSSProperties } from 'react'
import { useRafScroll } from '../hooks/useRafScroll'

const CURTAIN_COLUMNS = 28
const CURTAIN_ROWS = 14
const TOTAL_CELLS = CURTAIN_COLUMNS * CURTAIN_ROWS
const NOISE = 0.35
const BAND = 0.06
const START_VH_RATIO = 0.65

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

function readNavHeight() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
  return parseFloat(raw) || 64
}

export function SectionCurtain() {
  const ref = useRef<HTMLDivElement>(null)
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [sorted] = useState(buildSortedThresholds)
  const [show] = useState(shouldShowCurtain)
  const [navHeight] = useState(readNavHeight)
  const frontPtr = useRef(0)
  const clearPtr = useRef(0)
  const lastP = useRef(-1)

  useRafScroll(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const start = window.innerHeight * START_VH_RATIO
    const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
    const minReachableTop = rect.top + window.scrollY - maxScrollY
    const end = Math.max(navHeight, minReachableTop)
    const p = start > end ? Math.min(1, Math.max(0, (start - rect.top) / (start - end))) : 1
    if (p === lastP.current) return
    lastP.current = p

    const frontCount = countAtOrBelow(sorted, p)
    const clearCount = countAtOrBelow(sorted, p >= 1 ? 1 : p - BAND)

    // Nested ranges (clear ⊆ blue ⊆ touched): growing expands the outer bound
    // (front) before the inner bound (clear); shrinking must contract the
    // inner bound before the outer one, or the outer shrink repaints cells
    // the inner bound still thinks are 'clear'.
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
    while (clearPtr.current > clearCount) {
      clearPtr.current--
      const cell = cellRefs.current[sorted[clearPtr.current].index]
      if (cell) cell.dataset.state = 'blue'
    }
    while (frontPtr.current > frontCount) {
      frontPtr.current--
      const cell = cellRefs.current[sorted[frontPtr.current].index]
      if (cell) delete cell.dataset.state
    }
  }, show)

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
