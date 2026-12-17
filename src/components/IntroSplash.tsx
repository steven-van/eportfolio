import { useState, type AnimationEvent, type CSSProperties } from 'react'

const CURTAIN_COLUMNS = 28
const CURTAIN_ROWS = 14
// When the dissolve starts, how long the sweep takes to cross from the first to the last
// column, and how much each pixel's timing is randomized within that window (0 = a clean
// left-to-right wipe, 1 = pure noise) — this is what gives the boundary its dithered, uneven
// edge instead of a straight line. The last pixel finishes at SWEEP_START + SWEEP_SPAN + 350
// (the pulse's own duration) — keep that in sync with --hero-reveal-sync in page.css, which
// times the Hero section's own entrance to start right as this finishes.
const SWEEP_START = 500
const SWEEP_SPAN = 900
const NOISE = 0.7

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

function shouldShowIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function IntroSplash() {
  const [show, setShow] = useState(shouldShowIntro)
  const [delays] = useState(buildPixelDelays)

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
