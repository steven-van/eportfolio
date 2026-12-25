// Exponential smoothing time constant: a scrub updates every scroll frame but approaches the
// target over a few frames, so wheel notches read as fluid motion instead of jumps.
const SMOOTHING_MS = 80
const SETTLED = 0.0004

// Follows a progress (0 to 1) read from the scroll position: `apply` gets the smoothed value, first at
// once, then on each frame until it has caught up with `measure`. Returns the cleanup.
export function scrubOnScroll(measure: () => number, apply: (progress: number) => void) {
  let raf = 0
  let current: number | null = null
  let lastTime = 0

  const tick = (now: number) => {
    raf = 0
    const target = measure()
    if (current === null) current = target
    const dt = lastTime ? Math.min(64, now - lastTime) : 16.7
    lastTime = now
    const diff = target - current
    if (Math.abs(diff) < SETTLED) {
      current = target
      apply(current)
      lastTime = 0
      return
    }
    current += diff * (1 - Math.exp(-dt / SMOOTHING_MS))
    apply(current)
    raf = requestAnimationFrame(tick)
  }

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(tick)
  }

  kick()
  window.addEventListener('scroll', kick, { passive: true })
  window.addEventListener('resize', kick)
  return () => {
    if (raf) cancelAnimationFrame(raf)
    window.removeEventListener('scroll', kick)
    window.removeEventListener('resize', kick)
  }
}
