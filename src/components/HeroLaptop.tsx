import { useEffect, useState, type CSSProperties } from 'react'
import { useUi } from '../hooks/useUi'
import {
  MORPH_MS,
  useVoxelMorph,
  type ScatterRange,
  type VoxelLayout,
  type VoxelTarget,
} from '../hooks/useVoxelMorph'
import { Voxel, type VoxelFace } from './Voxel'
import { layoutVoxelWord } from './voxelFont'

// The laptop in grid units: a 12 x 7 base, and a 12 x 7 lid hinged on the back-top edge of the
// base. The scene is centred on the base, so that edge sits at y = 3, z = -3.
const COLS = 12
const BASE_ROWS = 7
const LID_ROWS = 7
const HINGE = { y: 3, z: -3 }
const LID_OPEN_DEG = 12
// Inside the lid bezel, top row first: 1 = lit pixel, 2 = blinking caret.
const DISPLAY = ['0000000000', '0100000000', '0010000000', '0100220000', '0000000000']
const TAG_DEPTH = 4
// Voxels the tag does not use stay close, so they never cross the hero text.
const SCATTER: ScatterRange = [2, 6]

// Entrance, in ms: the base drops in front row first, the lid fades in closed and opens,
// then the screen pixels light up one by one.
const BASE_START = 120
const ROW_STAGGER = 50
const LID_OPEN_AT = 880
const LID_OPEN_MS = 1000
const BOOT_AT = LID_OPEN_AT + LID_OPEN_MS + 100
const BOOT_STAGGER = 70

type Kind = 'key' | 'key-alt' | 'pad' | 'screen' | 'lit' | 'caret'
// culled: faces covered by a neighbour, or facing down (the camera looks from above).
type Part = {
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
const ENTRANCE_MS = BOOT_AT + LIT_ORDER.length * BOOT_STAGGER + 120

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
  if (row === 5 && col >= 4 && col <= 7) return 'pad'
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
      if (pixel === '1' || pixel === '2') {
        kind = pixel === '1' ? 'lit' : 'caret'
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
const BASE = PARTS.filter((p) => !p.lid)
const LID = PARTS.filter((p) => p.lid)
const LAYOUTS = [PARTS.map((p) => p.home), tagLayout(PARTS)]
const LID_STYLE = {
  '--hinge-y': HINGE.y,
  '--hinge-z': HINGE.z,
  '--lid-deg': `${LID_OPEN_DEG}deg`,
  '--lid-at': `${LID_OPEN_AT}ms`,
  '--lid-ms': `${LID_OPEN_MS}ms`,
} as CSSProperties

const voxelStyle = ({ home, delay }: Part) =>
  ({ '--x': home.x, '--y': home.y, '--z': home.z, '--d': `${delay}ms` }) as CSSProperties

// A click mid-entrance jumps the entrance to its end, so the morph starts from the settled laptop.
function finishEntrance(scene: HTMLElement) {
  for (const animation of scene.getAnimations({ subtree: true })) {
    if (animation instanceof CSSAnimation && animation.effect?.getTiming().iterations !== Infinity) {
      animation.finish()
    }
  }
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A voxel laptop that opens on load and turns round; a click reshapes it into "</>" and back.
// The spin pauses while the hero is off screen. Hidden faces are culled only once the laptop
// has settled, so cubes in flight never show a missing side.
export function HeroLaptop() {
  const ui = useUi()
  const { sceneRef, onStep } = useVoxelMorph<HTMLButtonElement>(LAYOUTS, SCATTER)
  const [tag, setTag] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [culled, setCulled] = useState(false)
  const [settleMs, setSettleMs] = useState<number | null>(() => (reducedMotion() ? 0 : ENTRANCE_MS))

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(scene)
    return () => observer.disconnect()
  }, [sceneRef])

  useEffect(() => {
    if (settleMs === null) return
    const timer = window.setTimeout(() => setCulled(true), settleMs)
    return () => window.clearTimeout(timer)
  }, [settleMs])

  const toggle = () => {
    if (sceneRef.current) finishEntrance(sceneRef.current)
    setTag(!tag)
    setCulled(false)
    setSettleMs(tag ? (reducedMotion() ? 0 : MORPH_MS) : null)
    onStep(tag ? 0 : 1, tag ? 1 : 0)
  }

  const className = ['hero-laptop__toggle', !onScreen && 'is-paused', culled && 'is-culled'].filter(Boolean).join(' ')

  return (
    <button
      ref={sceneRef}
      type="button"
      className={className}
      aria-pressed={tag}
      aria-label={ui.heroLaptopMorph}
      onClick={toggle}
    >
      <span className="hero-laptop__rig">
        <span className="hero-laptop__stage">
          {BASE.map((part, i) => (
            <Voxel key={i} closed culled={part.culled} kind={part.kind} style={voxelStyle(part)} />
          ))}
          <span className="hero-laptop__lid" style={LID_STYLE}>
            {LID.map((part, i) => (
              <Voxel key={i} closed culled={part.culled} kind={part.kind} style={voxelStyle(part)} />
            ))}
          </span>
        </span>
      </span>
    </button>
  )
}
