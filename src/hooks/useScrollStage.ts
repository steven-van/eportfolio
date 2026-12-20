import { useEffect, useRef } from 'react'
import { useMotionGate } from './useMotionGate'
import { useRafScroll } from './useRafScroll'

const NARROW_QUERY = '(max-width: 39.9375rem)'

export type ScrollStageMode = 'overlay' | 'stack'

// Drives pinned scroll stages and timeline progress directly through the DOM so scrolling never triggers a React render.
export function useScrollStage<T extends HTMLElement>(count: number, mode: ScrollStageMode) {
  const ref = useRef<T>(null)
  const active = useMotionGate(NARROW_QUERY) && count >= 2

  useRafScroll(() => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    const total = rect.height - vh
    const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
    const progress = p * (count - 1)

    el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item, i) => {
      if (mode === 'stack') {
        // progress only spans [0, count - 1], but each item's fade window needs
        // [i - 0.5, i + 0.5] to be reachable — rescale so the first item starts
        // at 0 and the last item reaches 1 by the end of the scroll-through.
        const stackProgress = progress * (count / (count - 1))
        const t = Math.min(1, Math.max(0, stackProgress - i))
        item.style.opacity = String(t)
        item.style.transform = `translateY(${(1 - t) * 16}px)`
      } else {
        const distance = Math.abs(progress - i)
        item.style.opacity = String(Math.max(0, 1 - distance * 1.6))
        item.style.transform = `translateY(${(progress - i) * 28}px)`
      }
    })

    const fill = el.querySelector<HTMLElement>('.timeline__spine-fill')
    fill?.style.setProperty('--progress', String(progress / (count - 1)))
    const activeDot = Math.round(progress)
    el.querySelectorAll<HTMLElement>('.timeline__dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeDot)
    })
  }, active)

  useEffect(() => {
    if (active) return
    const el = ref.current
    if (!el) return
    el.querySelectorAll<HTMLElement>('[data-stage-item]').forEach((item) => {
      item.style.opacity = ''
      item.style.transform = ''
    })
    el.querySelector<HTMLElement>('.timeline__spine-fill')?.style.removeProperty('--progress')
    el.querySelectorAll<HTMLElement>('.timeline__dot').forEach((dot) => dot.classList.remove('is-active'))
  }, [active])

  return { ref, active }
}
