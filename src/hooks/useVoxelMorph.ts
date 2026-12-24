import { useCallback, useEffect, useRef } from 'react'

// Where one voxel sits in a shape, in grid units, in its parent's frame. rx tilts the cube itself.
export type VoxelTarget = { x: number; y: number; z?: number; rx?: number }
// Entry i places voxel i (document order); a missing entry sends that voxel off stage.
export type VoxelLayout = readonly (VoxelTarget | null | undefined)[]
// How far unused voxels fly, in grid units from the centre of the scene (doubled horizontally).
export type ScatterRange = readonly [min: number, max: number]

// The wave: the voxel farthest from its origin leaves this much later, give or take a little.
const WAVE_MS = 260
const JITTER_MS = 40
const HOP_MS = 760
const HOP_MIN = 40
const HOP_MAX = 160
// Time for every voxel to land after a morph starts.
export const MORPH_MS = HOP_MS + WAVE_MS + JITTER_MS
const SCATTER_DEPTH = 12

function scatter(el: HTMLElement, [min, max]: ScatterRange) {
  const angle = Math.random() * Math.PI * 2
  const distance = min + Math.random() * (max - min)
  el.style.setProperty('--x', (Math.cos(angle) * distance * 2).toFixed(2))
  el.style.setProperty('--y', (Math.sin(angle) * distance * 0.6).toFixed(2))
  el.style.setProperty('--z', ((Math.random() - 0.4) * SCATTER_DEPTH).toFixed(2))
  el.style.setProperty('--rx', `${Math.round(Math.random() * 360)}deg`)
  el.style.setProperty('--ry', `${Math.round(Math.random() * 360)}deg`)
  el.classList.add('is-off')
}

// How far each voxel is from `origin` on screen, from 0 to 1 for the farthest.
function distancesFrom(origin: { x: number; y: number }, voxels: HTMLElement[]) {
  const distances = voxels.map((el) => {
    const box = el.getBoundingClientRect()
    return Math.hypot(box.left + box.width / 2 - origin.x, box.top + box.height / 2 - origin.y)
  })
  const farthest = Math.max(1, ...distances)
  return distances.map((distance) => distance / farthest)
}

// Morphs the pool of `.vox` elements inside sceneRef from one layout to another. Positions are
// custom properties on each voxel, so the move itself is a CSS transition and stays interruptible;
// a one-shot depth hop on the inner cube makes each voxel arc through space on the way.
export function useVoxelMorph<T extends HTMLElement>(
  layouts: readonly VoxelLayout[],
  scatterRange: ScatterRange,
) {
  const sceneRef = useRef<T>(null)
  const hops = useRef<Animation[]>([])

  const cancelHops = useCallback(() => {
    hops.current.forEach((a) => a.cancel())
    hops.current = []
  }, [])

  useEffect(() => cancelHops, [cancelHops])

  // `origin` is where the wave starts, in viewport pixels; the centre of the scene by default.
  const morphTo = useCallback(
    (to: number, origin?: { x: number; y: number }) => {
      cancelHops()
      const scene = sceneRef.current
      const layout = layouts[to]
      if (!scene || !layout) return
      const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const easing = getComputedStyle(document.documentElement).getPropertyValue('--ease-in-out').trim()

      const box = scene.getBoundingClientRect()
      const voxels = [...scene.querySelectorAll<HTMLElement>('.vox')]
      const distances = distancesFrom(origin ?? { x: box.left + box.width / 2, y: box.top + box.height / 2 }, voxels)

      voxels.forEach((el, i) => {
        const delay = animate ? Math.round(distances[i] * WAVE_MS + Math.random() * JITTER_MS) : 0
        el.style.transitionDelay = `${delay}ms`
        const cell = layout[i]
        if (!cell) {
          scatter(el, scatterRange)
          return
        }
        el.style.setProperty('--x', String(cell.x))
        el.style.setProperty('--y', String(cell.y))
        el.style.setProperty('--z', String(cell.z ?? 0))
        el.style.setProperty('--rx', `${cell.rx ?? 0}deg`)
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
    [cancelHops, layouts, scatterRange],
  )

  return { sceneRef, morphTo }
}
