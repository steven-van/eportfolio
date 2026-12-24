import { useCallback, useEffect, useMemo, useRef } from 'react'
import { layoutVoxelWord, WORD_ROWS } from '../components/voxelFont'
import { drawVoxels, readVoxelPalette, type Voxel, type VoxelPalette } from '../components/voxelCanvas'
import { prefersReducedMotion } from '../utils/motion'

// Margin, in grid units, kept around the widest word so the perspective never clips it.
const SIDE_MARGIN = 3
const MAX_PITCH = 19
// Room above and below the word for the voxels in flight, as a share of its box (see .exp-word).
const BLEED = 0.25

const MOVE_MS = 760
const FADE_MS = 420
const MAX_DELAY_MS = 180
const HOP_MIN = 40
const HOP_MAX = 160
const TURN = Math.PI * 2

const REST: Voxel = { x: 0, y: 0, z: 0, rx: 0, ry: 0, hop: 0, opacity: 0 }
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const progress = (elapsed: number, duration: number) => easeInOut(Math.min(1, Math.max(0, elapsed / duration)))

// A voxel on its way from one place to another; `hop` makes it arc toward the viewer.
type Flight = { from: Voxel; to: Voxel; delay: number; hop: number }

// Voxels the word does not use tumble away, faded out, in a flattened ring around it.
function scattered(): Voxel {
  const angle = Math.random() * TURN
  const distance = 6 + Math.random() * 8
  return {
    x: Math.cos(angle) * distance * 2,
    y: Math.sin(angle) * distance * 0.6,
    z: (Math.random() - 0.4) * 12,
    rx: Math.random() * TURN,
    ry: Math.random() * TURN,
    hop: 0,
    opacity: 0,
  }
}

function sample({ from, to, delay, hop }: Flight, elapsed: number): Voxel {
  const move = progress(elapsed - delay, MOVE_MS)
  const fade = progress(elapsed - delay, FADE_MS)
  const mix = (a: number, b: number, t = move) => a + (b - a) * t
  return {
    x: mix(from.x, to.x),
    y: mix(from.y, to.y),
    z: mix(from.z, to.z),
    rx: mix(from.rx, to.rx),
    ry: mix(from.ry, to.ry),
    hop: from.hop * (1 - move) + hop * Math.sin(Math.PI * move),
    opacity: mix(from.opacity, to.opacity, fade),
  }
}

// Sculpts one word at a time in voxels, on a canvas: `onStep` morphs the current word into another.
// The pool holds enough voxels for the longest word. A morph starts from wherever the voxels are,
// so it can be interrupted, and nothing is drawn between two morphs.
export function useVoxelWord(words: string[]) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const voxels = useRef<Voxel[]>([])
  const palette = useRef<VoxelPalette | null>(null)
  const frame = useRef(0)

  const { layouts, poolSize, cols } = useMemo(() => {
    const laidOut = words.map(layoutVoxelWord)
    return {
      layouts: laidOut.map((word) => word.cells),
      poolSize: Math.max(0, ...laidOut.map((word) => word.cells.length)),
      cols: Math.max(0, ...laidOut.map((word) => word.width)) + SIDE_MARGIN,
    }
  }, [words])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !canvas.clientWidth) return
    palette.current ??= readVoxelPalette(canvas)
    drawVoxels(canvas, voxels.current, Math.min(MAX_PITCH, canvas.clientWidth / cols), palette.current)
  }, [cols])

  // Also draws the first word once the pinned scene gives the canvas a size.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const observer = new ResizeObserver(() => {
      palette.current = null
      draw()
    })
    observer.observe(canvas)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [draw])

  // `from` < 0 places the voxels at once (first word).
  const onStep = useCallback(
    (to: number, from: number) => {
      const cells = layouts[to]
      if (!cells) return
      cancelAnimationFrame(frame.current)
      const animate = from >= 0 && !prefersReducedMotion()
      const flights = Array.from({ length: poolSize }, (_, i): Flight => {
        const cell = cells[i]
        return {
          from: voxels.current[i] ?? REST,
          to: cell ? { ...REST, x: cell.x, y: cell.y, opacity: 1 } : scattered(),
          delay: Math.random() * MAX_DELAY_MS,
          hop: cell ? HOP_MIN + Math.random() * (HOP_MAX - HOP_MIN) : 0,
        }
      })
      if (!animate) {
        voxels.current = flights.map((flight) => flight.to)
        draw()
        return
      }
      let start = 0
      const tick = (now: number) => {
        start ||= now
        const elapsed = now - start
        voxels.current = flights.map((flight) => sample(flight, elapsed))
        draw()
        if (elapsed < MOVE_MS + MAX_DELAY_MS) frame.current = requestAnimationFrame(tick)
      }
      frame.current = requestAnimationFrame(tick)
    },
    [draw, layouts, poolSize],
  )

  return { canvasRef, onStep, box: { cols, rows: WORD_ROWS, bleed: BLEED } }
}
