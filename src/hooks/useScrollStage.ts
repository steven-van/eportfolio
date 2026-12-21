import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useMotionGate } from './useMotionGate'

const NARROW_QUERY = '(max-width: 39.9375rem)'
// Exponential smoothing time constant: scrub updates every scroll frame but approaches the
// target over a few frames, so wheel notches read as fluid motion instead of jumps.
const SMOOTHING_MS = 80
const SETTLED = 0.0004

export type ScrollStageOptions = {
  // Called when the active item changes; `from` is -1 on the first update.
  onStep?: (to: number, from: number) => void
  // Also publish the scroll progress (0 to 1) as `--stage-t` on the stage, for CSS to scrub with.
  scrub?: boolean
}

// Drives a pinned scroll stage directly through the DOM so scrolling never triggers a React render:
// the active step (for `onStep`, `is-active` and the timeline) and, with `scrub`, the smoothed progress.
export function useScrollStage<T extends HTMLElement>(count: number, { onStep, scrub = false }: ScrollStageOptions = {}) {
  const ref = useRef<T>(null)
  const motionAllowed = useMotionGate(NARROW_QUERY) && count >= 2
  const [tooTall, setTooTall] = useState(false)
  const active = motionAllowed && !tooTall
  const stepRef = useRef(-1)

  // A pinned scene taller than the viewport would hide the bottom of every item (short
  // windows, 200% zoom): fall back to the plain list. Measured before paint, so no flash.
  useLayoutEffect(() => {
    if (!active) return
    const inner = ref.current?.querySelector<HTMLElement>('.pin-stage__inner')
    if (!inner) return
    const check = () => {
      const stickyTop = parseFloat(getComputedStyle(inner).top) || 0
      if (inner.offsetHeight + stickyTop > window.innerHeight) setTooTall(true)
    }
    check()
    const observer = new ResizeObserver(check)
    observer.observe(inner)
    window.addEventListener('resize', check)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', check)
    }
  }, [active])

  // Once fallen back, retry the pinned scene whenever the window changes size.
  useEffect(() => {
    if (!tooTall) return
    const retry = () => setTooTall(false)
    window.addEventListener('resize', retry)
    return () => window.removeEventListener('resize', retry)
  }, [tooTall])

  useEffect(() => {
    if (!active) return
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll<HTMLElement>('[data-stage-item]')
    const dots = el.querySelectorAll<HTMLElement>('.timeline__dot')
    const spineFill = el.querySelector<HTMLElement>('.timeline__spine-fill')
    let raf = 0
    let current: number | null = null
    let lastTime = 0

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      return total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
    }

    const apply = (p: number) => {
      // Scrubbed scenes and step timelines both advance in equal bands, one per item.
      const activeIndex = Math.min(count - 1, Math.floor(p * count))
      if (activeIndex !== stepRef.current) {
        const from = stepRef.current
        stepRef.current = activeIndex
        onStep?.(activeIndex, from)
        items.forEach((item, i) => item.classList.toggle('is-active', i === activeIndex))
        dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeIndex))
      }
      // The spine fill reaches each dot exactly when that step becomes active.
      const fill = Math.min(1, (p * count) / (count - 1))
      spineFill?.style.setProperty('--progress', fill.toFixed(4))
      if (scrub) el.style.setProperty('--stage-t', p.toFixed(4))
    }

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
  }, [active, count, onStep, scrub])

  useEffect(() => {
    if (active) return
    stepRef.current = -1
    const el = ref.current
    if (!el) return
    el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item) => item.classList.remove('is-active'))
    el.querySelectorAll<HTMLElement>('.timeline__dot').forEach((dot) => dot.classList.remove('is-active'))
    el.querySelector<HTMLElement>('.timeline__spine-fill')?.style.removeProperty('--progress')
    el.style.removeProperty('--stage-t')
  }, [active])

  return { ref, active }
}
