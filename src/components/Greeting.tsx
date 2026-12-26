import type { CSSProperties } from 'react'
import { layoutVoxelWord, WORD_ROWS } from '../voxel/voxelFont'

// Width of the longest greeting: they all share it, so their voxels have the same size.
const GREETING_COLS = 46
const STYLE = { '--cols': GREETING_COLS } as CSSProperties
// Side of a voxel; the rest of its cell is the gap to the next one.
const VOXEL = 0.86
// Eleven start times, dealt so that neighbours do not fall together.
const fallDelay = (index: number) => `${((index * 7) % 11) * 28}ms`

// A greeting drawn in voxels, decorative: the name of the language stands under it. On hover the voxels
// fall into place, each after its own delay (see profile.css).
export function Greeting({ text }: { text: string }) {
  const { cells, width } = layoutVoxelWord(text)
  // the word is laid out around the origin: the drawing starts at its left edge
  const viewBox = `${-width / 2} ${-WORD_ROWS / 2} ${GREETING_COLS} ${WORD_ROWS}`
  return (
    <svg className="greeting" viewBox={viewBox} style={STYLE} aria-hidden="true">
      {cells.map(({ x, y }, i) => (
        <rect
          key={i}
          x={x - 0.5}
          y={y - 0.5}
          width={VOXEL}
          height={VOXEL}
          style={{ '--d': fallDelay(i) } as CSSProperties}
        />
      ))}
    </svg>
  )
}
