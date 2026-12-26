import { useCallback, useEffect, useMemo, useRef } from 'react'
import { prefersReducedMotion } from '../utils/motion'
import { drawVoxels, readVoxelPalette, type Voxel, type VoxelPalette } from '../voxel/voxelCanvas'
import { flight, fly, REST, scattered } from '../voxel/voxelFlight'
import { layoutVoxelWord, WORD_ROWS } from '../voxel/voxelFont'

// Margin, in grid units, kept around the widest word so the perspective never clips it.
const SIDE_MARGIN = 3
const MAX_PITCH = 28
// Room above and below the word for the voxels in flight, as a share of its box (see .exp-word).
const BLEED = 0.25

const MAX_DELAY_MS = 180
// Voxels the word does not use fly this far.
const SCATTER = [6, 14] as const

const TILT = { tiltX: (-14 * Math.PI) / 180, tiltY: (-12 * Math.PI) / 180, perspective: 1400 }

// Sculpts one word at a time in voxels, on a canvas: `onStep` morphs the current word into another.
// The pool holds enough voxels for the longest word. A morph starts from wherever the voxels are,
// so it can be interrupted, and nothing is drawn between two morphs.
export function useVoxelWord(words: string[]) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const voxels = useRef<Voxel[]>([])
  const palette = useRef<VoxelPalette | null>(null)
  const stop = useRef<(() => void) | null>(null)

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
    const pitch = Math.min(MAX_PITCH, canvas.clientWidth / cols)
    drawVoxels(canvas, voxels.current, { ...TILT, pitch }, palette.current)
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
      stop.current?.()
    }
  }, [draw])

  // `from` < 0 places the voxels at once (first word).
  const onStep = useCallback(
    (to: number, from: number) => {
      const cells = layouts[to]
      if (!cells) return
      stop.current?.()
      const targets = Array.from({ length: poolSize }, (_, i): Voxel => {
        const cell = cells[i]
        return cell ? { ...REST, x: cell.x, y: cell.y, opacity: 1 } : scattered(SCATTER)
      })
      const show = (next: Voxel[]) => {
        voxels.current = next
        draw()
      }
      if (from < 0 || prefersReducedMotion()) return show(targets)
      const flights = targets.map((target, i) => flight(voxels.current[i] ?? REST, target, Math.random() * MAX_DELAY_MS))
      stop.current = fly(flights, show)
    },
    [draw, layouts, poolSize],
  )

  return { canvasRef, onStep, box: { cols, rows: WORD_ROWS, bleed: BLEED } }
}
