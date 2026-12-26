import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { prefersReducedMotion, startAnimationTimer } from '../utils/motion'
import { COLS, ENTRANCE_MS, LAPTOP, laptopEntrance, MATERIALS, TAG } from '../voxel/laptopModel'
import { drawVoxels, readVoxelPalette, voxelCentres, type Voxel, type VoxelPalette } from '../voxel/voxelCanvas'
import { flight, fly, scattered } from '../voxel/voxelFlight'

// Size of the canvas in laptop widths, so the voxels in flight are not cut off (see .hero-laptop__canvas).
export const CANVAS_COLS = 2.2
export const CANVAS_ROWS = 1.4

// Seen from a little above, from three laptop widths away.
const TILT = (-20 * Math.PI) / 180
const DISTANCE = 3
// The lid rises above the base's centre, so the scene sits a little low (in grid units) to centre the whole.
const OFFSET = 0.6
// Voxels the tag does not use stay close, so they never cross the hero text.
const SCATTER = [2, 6] as const
// The wave of a morph: the voxel farthest from its origin leaves this much later, give or take a little.
const WAVE_MS = 260
const JITTER_MS = 40

const START = laptopEntrance(0)

// Draws the voxel laptop of the hero on a canvas: its entrance, once, then `morphTo` reshapes it into the
// "</>" tag and back. `skip` ends the entrance at once. A morph starts from wherever the voxels are, so it
// can be interrupted, and nothing is drawn while nothing moves.
export function useVoxelLaptop(skip: boolean) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const voxels = useRef<Voxel[]>(START)
  const palette = useRef<VoxelPalette | null>(null)
  const lean = useRef({ x: 0, y: 0 })
  const entered = useRef(false)
  // Stops what is playing (entrance or morph), null when nothing is.
  const stop = useRef<(() => void) | null>(null)

  const viewOf = (canvas: HTMLCanvasElement) => {
    const laptopWidth = canvas.clientWidth / CANVAS_COLS
    const pitch = laptopWidth / COLS
    return {
      pitch,
      tiltX: TILT + lean.current.x,
      tiltY: lean.current.y,
      perspective: laptopWidth * DISTANCE,
      offsetY: OFFSET * pitch,
    }
  }

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.clientWidth) return
    palette.current ??= readVoxelPalette(canvas, MATERIALS)
    drawVoxels(canvas, voxels.current, viewOf(canvas), palette.current)
  }, [])

  const show = useCallback(
    (next: Voxel[]) => {
      voxels.current = next
      draw()
    },
    [draw],
  )

  // The entrance follows the same clock as the rest of the hero (see startAnimationTimer).
  useLayoutEffect(() => {
    if (entered.current) return
    if (skip || prefersReducedMotion()) {
      entered.current = true
      show(LAPTOP)
      return
    }
    const clock = startAnimationTimer({ duration: ENTRANCE_MS })
    let frame = requestAnimationFrame(function tick() {
      const time = Number(clock.currentTime ?? 0)
      if (time >= ENTRANCE_MS) {
        entered.current = true
        stop.current = null
        show(LAPTOP)
        return
      }
      show(laptopEntrance(time))
      frame = requestAnimationFrame(tick)
    })
    const cancel = () => {
      cancelAnimationFrame(frame)
      clock.cancel()
    }
    stop.current = cancel
    return cancel
  }, [skip, show])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const observer = new ResizeObserver(() => {
      palette.current = null
      draw()
    })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [draw])

  useEffect(() => () => stop.current?.(), [])

  // `origin` is where the wave starts, in viewport px; the middle of the laptop by default.
  const morphTo = useCallback(
    (shape: 'laptop' | 'tag', origin?: { x: number; y: number }) => {
      const canvas = canvasRef.current
      if (!canvas) return
      stop.current?.()
      stop.current = null
      entered.current = true
      const targets = shape === 'laptop' ? LAPTOP : TAG.map((cell) => cell ?? scattered(SCATTER))
      if (prefersReducedMotion()) return show(targets)

      const box = canvas.getBoundingClientRect()
      const from = origin
        ? { x: origin.x - box.left - box.width / 2, y: origin.y - box.top - box.height / 2 }
        : { x: 0, y: 0 }
      const distances = voxelCentres(voxels.current, viewOf(canvas)).map(([x, y]) => Math.hypot(x - from.x, y - from.y))
      const farthest = Math.max(1, ...distances)
      const flights = targets.map((to, i) =>
        flight(voxels.current[i], to, (distances[i] / farthest) * WAVE_MS + Math.random() * JITTER_MS),
      )
      stop.current = fly(flights, (next, landed) => {
        if (landed) stop.current = null
        show(next)
      })
    },
    [show],
  )

  // Turns the scene, in radians.
  const leanTo = useCallback(
    (x: number, y: number) => {
      lean.current = { x, y }
      // what is playing draws every frame already
      if (!stop.current) draw()
    },
    [draw],
  )

  return { canvasRef, morphTo, leanTo }
}
