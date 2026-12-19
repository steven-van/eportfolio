import { useEffect, useLayoutEffect, useState, type AnimationEvent, type CSSProperties } from 'react'

const CURTAIN_COLUMNS = 28
const CURTAIN_ROWS = 14
const SWEEP_START = 120
const SWEEP_SPAN = 380
const NOISE = 0.7
const SEEN_KEY = 'intro-seen'

function buildPixelDelays() {
  const delays: number[] = []
  for (let i = 0; i < CURTAIN_COLUMNS * CURTAIN_ROWS; i++) {
    const col = i % CURTAIN_COLUMNS
    const ordered = (col / (CURTAIN_COLUMNS - 1)) * SWEEP_SPAN
    const noise = Math.random() * SWEEP_SPAN
    delays.push(SWEEP_START + ordered * (1 - NOISE) + noise * NOISE)
  }
  return delays
}

function introAllowed() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(SEEN_KEY)
  } catch {
    return true
  }
}

export function IntroSplash() {
  const [show, setShow] = useState(introAllowed)
  const [delays] = useState(buildPixelDelays)

  useLayoutEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Storage unavailable: the splash still plays once per page load.
    }
    const root = document.documentElement
    root.classList.add('intro-active')
    return () => root.classList.remove('intro-active')
  }, [show])

  useEffect(() => {
    if (!show) return
    const skip = () => setShow(false)
    window.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [show])

  if (!show) return null

  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.animationName === 'intro-overlay-out') setShow(false)
  }

  return (
    <div className="intro-splash" aria-hidden="true" onAnimationEnd={onAnimationEnd}>
      <div className="intro-splash__backdrop" />
      <div className="intro-splash__curtain">
        {delays.map((delay, i) => (
          <span key={i} className="intro-splash__px" style={{ '--delay': `${delay}ms` } as CSSProperties} />
        ))}
      </div>
    </div>
  )
}
