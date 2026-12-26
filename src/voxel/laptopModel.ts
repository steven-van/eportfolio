import type { Voxel, VoxelFace, VoxelMaterials } from './voxelCanvas'
import { landing, moving, REST } from './voxelFlight'
import { layoutVoxelWord } from './voxelFont'

// The laptop in grid units: a 13 x 7 base, and a 13 x 7 lid hinged on the back-top edge of the
// base. The scene is centred on the base, so that edge sits at y = 3, z = -3.
export const COLS = 13
const BASE_ROWS = 7
const LID_ROWS = 7
const HINGE = { y: 3, z: -3 }
const LID_CLOSED = -Math.PI / 2
const LID_OPEN = (12 * Math.PI) / 180
// Inside the lid bezel (11 x 5), top row first: 1 = lit pixel. The ">_" prompt is centred: 3 columns either side.
const DISPLAY = ['00000000000', '00010000000', '00001000000', '00010011000', '00000000000']
const TAG_DEPTH = 4

// Entrance, in ms: the base drops in front row first, the lid fades in closed and opens,
// then the screen pixels light up one by one.
const BASE_START = 120
const ROW_STAGGER = 50
const DROP_MS = 700
const DROP_HEIGHT = 9
const FADE_MS = 220
const LID_OPEN_AT = 760
const LID_OPEN_MS = 600
const LID_FADE_AT = LID_OPEN_AT - 240
const BOOT_AT = LID_OPEN_AT + LID_OPEN_MS + 60
const BOOT_STAGGER = 50
const PIXEL_ON_MS = 120

export const MATERIALS = {
  key: { face: 'top', fill: 'color-mix(in oklab, var(--color-accent) 12%, var(--color-paper))' },
  'key-alt': { face: 'top', fill: 'color-mix(in oklab, var(--color-accent) 24%, var(--color-paper))' },
  pad: { face: 'top', fill: 'color-mix(in oklab, var(--color-accent) 18%, var(--color-paper-2))' },
  screen: { face: 'front', fill: 'var(--color-paper)', outline: 'var(--color-rule-2)' },
  lit: { face: 'front', fill: 'var(--color-accent-hi)', outline: 'var(--color-accent-hi)' },
} satisfies VoxelMaterials
type Material = keyof typeof MATERIALS

// `x`, `y`, `z`: place in the scene for the base, in the frame of the lid (origin on the hinge) for the
// lid. `at`: when it drops in (base) or lights up (lit pixels). `covered`: faces hidden by a neighbour.
type Part = {
  x: number
  y: number
  z: number
  lid: boolean
  material?: Material
  at: number
  covered: VoxelFace[]
}

const LIT_ORDER = DISPLAY.flatMap((row, r) => [...row].flatMap((ch, c) => (ch === '0' ? [] : [`${r},${c}`])))
// When the whole screen is lit, and when the "_" (its last two pixels) starts to light up.
export const ENTRANCE_MS = BOOT_AT + (LIT_ORDER.length - 1) * BOOT_STAGGER + PIXEL_ON_MS
export const CURSOR_AT = ENTRANCE_MS - BOOT_STAGGER

// Rows run back to front in the base, bottom to top in the lid.
function coveredFaces(col: number, row: number, rows: number, lid: boolean): VoxelFace[] {
  const faces: VoxelFace[] = []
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

function baseMaterial(col: number, row: number): Material | undefined {
  if (row >= 1 && row <= 3 && col >= 1 && col <= COLS - 2) return (col + row) % 2 ? 'key' : 'key-alt'
  if (row === 5 && col >= 4 && col <= COLS - 5) return 'pad'
}

function buildLaptop(): Part[] {
  const parts: Part[] = []
  for (let row = 0; row < BASE_ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const jitter = ((col * 7 + row * 3) % 5) * 16
      parts.push({
        x: col - (COLS - 1) / 2,
        y: 3.5,
        z: row - 2.5,
        lid: false,
        material: baseMaterial(col, row),
        at: BASE_START + (BASE_ROWS - 1 - row) * ROW_STAGGER + jitter,
        covered: coveredFaces(col, row, BASE_ROWS, false),
      })
    }
  }
  for (let k = 0; k < LID_ROWS; k++) {
    const r = LID_ROWS - 2 - k
    for (let col = 0; col < COLS; col++) {
      const pixel = DISPLAY[r]?.[col - 1]
      parts.push({
        x: col - (COLS - 1) / 2,
        y: -(k + 0.5),
        z: -0.5,
        lid: true,
        material: pixel === '1' ? 'lit' : pixel === '0' ? 'screen' : undefined,
        at: pixel === '1' ? BOOT_AT + LIT_ORDER.indexOf(`${r},${col - 1}`) * BOOT_STAGGER : 0,
        covered: coveredFaces(col, k, LID_ROWS, true),
      })
    }
  }
  return parts
}

const PARTS = buildLaptop()

// A part in the scene, with the lid opened by `angle`.
function voxelOf({ x, y, z, lid, material }: Part, angle = LID_OPEN): Voxel {
  const voxel = { ...REST, x, y, z, opacity: 1, tint: 1, material }
  if (!lid) return voxel
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)]
  return { ...voxel, y: HINGE.y + y * cos - z * sin, z: HINGE.z + y * sin + z * cos, rx: angle }
}

// The laptop at rest, with only the faces that show.
export const LAPTOP: Voxel[] = PARTS.map((part) => ({ ...voxelOf(part), covered: part.covered }))

// The laptop `time` ms into its entrance.
export function laptopEntrance(time: number): Voxel[] {
  const angle = LID_CLOSED + (LID_OPEN - LID_CLOSED) * moving(time - LID_OPEN_AT, LID_OPEN_MS)
  return PARTS.map((part) => {
    const voxel = voxelOf(part, angle)
    if (!part.lid) {
      const height = DROP_HEIGHT * (1 - landing(time - part.at, DROP_MS))
      return { ...voxel, y: voxel.y - height, opacity: landing(time - part.at, FADE_MS) }
    }
    const isOff = part.material === 'lit' && time < part.at + PIXEL_ON_MS
    return {
      ...voxel,
      opacity: landing(time - LID_FADE_AT, FADE_MS),
      material: isOff ? 'screen' : part.material,
      covered: part.covered,
    }
  })
}

// "</>", extruded, centred on the scene.
function buildTag(): Voxel[] {
  const { cells } = layoutVoxelWord('</>')
  const ys = cells.map((c) => c.y)
  const mid = (Math.min(...ys) + Math.max(...ys)) / 2
  return cells.flatMap(({ x, y }) =>
    Array.from({ length: TAG_DEPTH }, (_, d) => ({ ...REST, x, y: y - mid, z: d - (TAG_DEPTH - 1) / 2, opacity: 1 })),
  )
}

// Where each voxel of the laptop goes in the tag; null for those it does not use. The tag is spread over
// the whole laptop, left to right, so both the base and the lid take part.
function buildTagLayout(): (Voxel | null)[] {
  const tag = buildTag()
  const byColumn = LAPTOP.map(({ x, y, z }, i) => ({ x, y, z, i })).sort((a, b) => a.x - b.x || a.y - b.y || a.z - b.z)
  const layout: (Voxel | null)[] = LAPTOP.map(() => null)
  tag.forEach((cell, j) => {
    layout[byColumn[Math.floor((j * LAPTOP.length) / tag.length)].i] = cell
  })
  return layout
}

export const TAG = buildTagLayout()
