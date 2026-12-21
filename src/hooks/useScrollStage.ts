import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useMotionGate } from './useMotionGate'
import { useRafScroll } from './useRafScroll'

const NARROW_QUERY = '(max-width: 39.9375rem)'

export type ScrollStageOptions = {
  // Called when the active item changes; `from` is -1 on the first update.
  onStep?: (to: number, from: number) => void
  // Also publish the scroll progress (0 to 1) as `--stage-t` on the stage, for CSS to scrub with.
  scrub?: boolean
}

// Legacy mode kept until Experience moves to its voxel scene.
type LegacyStageMode = 'overlay'

// Drives a pinned scroll stage directly through the DOM so scrolling never triggers a React render:
// the active step (for `onStep`, `is-active` and the timeline) and, with `scrub`, the raw progress.
export function useScrollStage<T extends HTMLElement>(
  count: number,
  options: ScrollStageOptions | LegacyStageMode = {},
) {
  const legacyOverlay = typeof options === 'string'
  const { onStep, scrub = false } = typeof options === 'string' ? {} : options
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

  useRafScroll(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    const total = rect.height - vh
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0

    // Switch halfway between timeline dots, so each dot sits in the middle of its step.
    const activeIndex = Math.round(p * (count - 1))
    if (activeIndex !== stepRef.current) {
      const from = stepRef.current
      stepRef.current = activeIndex
      onStep?.(activeIndex, from)
    }

    if (legacyOverlay) {
      const progress = p * (count - 1)
      el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item, i) => {
        const distance = Math.abs(progress - i)
        item.style.opacity = String(Math.max(0, 1 - distance * 1.6))
        item.style.transform = `translateY(${(progress - i) * 28}px)`
      })
    } else {
      el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item, i) => {
        item.classList.toggle('is-active', i === activeIndex)
      })
    }
    el.querySelectorAll<HTMLElement>('.timeline__dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeIndex)
    })
    el.querySelector<HTMLElement>('.timeline__spine-fill')?.style.setProperty('--progress', String(p))
    if (scrub) el.style.setProperty('--stage-t', p.toFixed(3))
  }, active)

  useEffect(() => {
    if (active) return
    stepRef.current = -1
    const el = ref.current
    if (!el) return
    el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item) => {
      item.style.opacity = ''
      item.style.transform = ''
      item.classList.remove('is-active')
    })
    el.querySelectorAll<HTMLElement>('.timeline__dot').forEach((dot) => dot.classList.remove('is-active'))
    el.querySelector<HTMLElement>('.timeline__spine-fill')?.style.removeProperty('--progress')
    el.style.removeProperty('--stage-t')
  }, [active])

  return { ref, active }
}
