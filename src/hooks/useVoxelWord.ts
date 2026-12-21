import { useCallback, useEffect, useMemo, useRef } from 'react'
import { layoutVoxelWord } from '../components/voxelFont'

const MAX_DELAY_MS = 180
const HOP_MS = 760
const HOP_MIN = 40
const HOP_MAX = 160
// Scattered voxels sit this many grid units away from the word, in a flattened ring.
const SCATTER_MIN = 6
const SCATTER_MAX = 14
const SCATTER_DEPTH = 12

function scatter(el: HTMLElement) {
  const angle = Math.random() * Math.PI * 2
  const distance = SCATTER_MIN + Math.random() * (SCATTER_MAX - SCATTER_MIN)
  el.style.setProperty('--x', (Math.cos(angle) * distance * 2).toFixed(2))
  el.style.setProperty('--y', (Math.sin(angle) * distance * 0.6).toFixed(2))
  el.style.setProperty('--z', ((Math.random() - 0.4) * SCATTER_DEPTH).toFixed(2))
  el.style.setProperty('--rx', `${Math.round(Math.random() * 360)}deg`)
  el.style.setProperty('--ry', `${Math.round(Math.random() * 360)}deg`)
  el.classList.add('is-off')
}

// Morphs a pool of voxels from one company name to the next. Positions are custom
// properties on each voxel, so the move itself is a CSS transition and stays interruptible;
// a one-shot depth hop on the inner cube makes each voxel arc through space on the way.
export function useVoxelWord(words: string[]) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const hops = useRef<Animation[]>([])
  const { layouts, poolSize, maxWidth } = useMemo(() => {
    const layouts = words.map(layoutVoxelWord)
    return {
      layouts,
      poolSize: Math.max(0, ...layouts.map((l) => l.cells.length)),
      maxWidth: Math.max(0, ...layouts.map((l) => l.width)),
    }
  }, [words])

  const cancelHops = useCallback(() => {
    hops.current.forEach((a) => a.cancel())
    hops.current = []
  }, [])

  useEffect(() => cancelHops, [cancelHops])

  const onStep = useCallback(
    (to: number, from: number) => {
      cancelHops()
      const scene = sceneRef.current
      const layout = layouts[to]
      if (!scene || !layout) return
      const animate = from >= 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const easing = getComputedStyle(document.documentElement).getPropertyValue('--ease-in-out').trim()

      scene.querySelectorAll<HTMLElement>('.exp-vox').forEach((el, i) => {
        const delay = animate ? Math.round(Math.random() * MAX_DELAY_MS) : 0
        el.style.transitionDelay = `${delay}ms`
        const cell = layout.cells[i]
        if (!cell) {
          scatter(el)
          return
        }
        el.style.setProperty('--x', String(cell.x))
        el.style.setProperty('--y', String(cell.y))
        el.style.setProperty('--z', '0')
        el.style.setProperty('--rx', '0deg')
        el.style.setProperty('--ry', '0deg')
        el.classList.remove('is-off')

        const cube = el.firstElementChild
        if (!animate || !cube) return
        const hop = HOP_MIN + Math.random() * (HOP_MAX - HOP_MIN)
        hops.current.push(
          cube.animate(
            [{ transform: 'none' }, { transform: `translateZ(${hop.toFixed(1)}px)` }, { transform: 'none' }],
            { duration: HOP_MS, delay, easing },
          ),
        )
      })
    },
    [cancelHops, layouts],
  )

  return { sceneRef, onStep, poolSize, maxWidth }
}
