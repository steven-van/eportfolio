import type { ScatterRange, VoxelLayout, VoxelTarget } from '../hooks/useVoxelMorph'
import type { VoxelFace } from '../components/Voxel'
import { layoutVoxelWord } from './voxelFont'

// The laptop in grid units: a 13 x 7 base, and a 13 x 7 lid hinged on the back-top edge of the
// base. The scene is centred on the base, so that edge sits at y = 3, z = -3.
export const COLS = 13
const BASE_ROWS = 7
const LID_ROWS = 7
export const HINGE = { y: 3, z: -3 }
export const LID_OPEN_DEG = 12
// Inside the lid bezel (11 x 5), top row first: 1 = lit pixel. The ">_" prompt is centred: 3 columns either side.
const DISPLAY = ['00000000000', '00010000000', '00001000000', '00010011000', '00000000000']
const TAG_DEPTH = 4
// Voxels the tag does not use stay close, so they never cross the hero text.
export const SCATTER: ScatterRange = [2, 6]

// Entrance, in ms: the base drops in front row first, the lid fades in closed and opens,
// then the screen pixels light up one by one.
const BASE_START = 120
const ROW_STAGGER = 50
export const LID_OPEN_AT = 760
export const LID_OPEN_MS = 600
const BOOT_AT = LID_OPEN_AT + LID_OPEN_MS + 60
const BOOT_STAGGER = 50
export const PIXEL_ON_MS = 120

type Kind = 'key' | 'key-alt' | 'pad' | 'screen' | 'lit'
// culled: faces covered by a neighbour, or facing down (the camera looks from above).
export type Part = {
  home: VoxelTarget
  scene: VoxelTarget
  lid: boolean
  kind?: Kind
  delay: number
  culled: VoxelFace[]
}

const tilt = (LID_OPEN_DEG * Math.PI) / 180
const cos = Math.cos(tilt)
const sin = Math.sin(tilt)
// Lid frame (origin on the hinge, opened by LID_OPEN_DEG) to scene frame, and back.
const lidToScene = ({ x, y, z = 0 }: VoxelTarget): VoxelTarget => ({
  x,
  y: HINGE.y + y * cos - z * sin,
  z: HINGE.z + y * sin + z * cos,
})
const sceneToLid = ({ x, y, z = 0 }: VoxelTarget): VoxelTarget => {
  const dy = y - HINGE.y
  const dz = z - HINGE.z
  return { x, y: dy * cos + dz * sin, z: dz * cos - dy * sin, rx: -LID_OPEN_DEG }
}

const LIT_ORDER = DISPLAY.flatMap((row, r) => [...row].flatMap((ch, c) => (ch === '0' ? [] : [`${r},${c}`])))
// When the whole screen is lit, and when the "_" (its last two pixels) starts to light up.
export const ENTRANCE_MS = BOOT_AT + (LIT_ORDER.length - 1) * BOOT_STAGGER + PIXEL_ON_MS
export const CURSOR_AT = ENTRANCE_MS - BOOT_STAGGER

// Faces hidden by the slab around them. Rows run back to front in the base, bottom to top in the lid.
function culledFaces(col: number, row: number, rows: number, lid: boolean): VoxelFace[] {
  const faces: VoxelFace[] = ['bottom']
  if (col > 0) faces.push('left')
  if (col < COLS - 1) faces.push('right')
  if (lid) {
    if (row < rows - 1) faces.push('top')
  } else {
    if (row > 0) faces.push('back')
    if (row < rows - 1) faces.push('front')
  }
  return faces
}

function baseKind(col: number, row: number): Kind | undefined {
  if (row >= 1 && row <= 3 && col >= 1 && col <= COLS - 2) return (col + row) % 2 ? 'key' : 'key-alt'
  if (row === 5 && col >= 4 && col <= COLS - 5) return 'pad'
}

function buildLaptop(): Part[] {
  const parts: Part[] = []
  for (let row = 0; row < BASE_ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const home = { x: col - (COLS - 1) / 2, y: 3.5, z: row - 2.5 }
      const jitter = ((col * 7 + row * 3) % 5) * 16
      const delay = BASE_START + (BASE_ROWS - 1 - row) * ROW_STAGGER + jitter
      const culled = culledFaces(col, row, BASE_ROWS, false)
      parts.push({ home, scene: home, lid: false, kind: baseKind(col, row), delay, culled })
    }
  }
  for (let k = 0; k < LID_ROWS; k++) {
    const r = LID_ROWS - 1 - k
    for (let col = 0; col < COLS; col++) {
      const home = { x: col - (COLS - 1) / 2, y: -(k + 0.5), z: -0.5 }
      const pixel = DISPLAY[r - 1]?.[col - 1]
      let kind: Kind | undefined
      let delay = 0
      if (pixel === '1') {
        kind = 'lit'
        delay = BOOT_AT + LIT_ORDER.indexOf(`${r - 1},${col - 1}`) * BOOT_STAGGER
      } else if (pixel === '0') {
        kind = 'screen'
      }
      const culled = culledFaces(col, k, LID_ROWS, true)
      parts.push({ home, scene: lidToScene(home), lid: true, kind, delay, culled })
    }
  }
  return parts
}

// "</>", extruded, centred on the scene.
function buildTag(): VoxelTarget[] {
  const { cells } = layoutVoxelWord('</>')
  const ys = cells.map((c) => c.y)
  const mid = (Math.min(...ys) + Math.max(...ys)) / 2
  return cells.flatMap(({ x, y }) =>
    Array.from({ length: TAG_DEPTH }, (_, d) => ({ x, y: y - mid, z: d - (TAG_DEPTH - 1) / 2 })),
  )
}

// Spread the tag over the whole laptop, left to right, so both the base and the lid take part;
// lid voxels get their target in the lid's frame since they live inside it.
function tagLayout(parts: Part[]): VoxelLayout {
  const tag = buildTag()
  const byColumn = parts
    .map((part, i) => ({ ...part.scene, i }))
    .sort((a, b) => a.x - b.x || a.y - b.y || (a.z ?? 0) - (b.z ?? 0))
  const layout: (VoxelTarget | null)[] = parts.map(() => null)
  tag.forEach((cell, j) => {
    const i = byColumn[Math.floor((j * parts.length) / tag.length)].i
    layout[i] = parts[i].lid ? sceneToLid(cell) : cell
  })
  return layout
}

const PARTS = buildLaptop()
export const BASE = PARTS.filter((p) => !p.lid)
export const LID = PARTS.filter((p) => p.lid)
export const LAYOUTS = [PARTS.map((p) => p.home), tagLayout(PARTS)]
