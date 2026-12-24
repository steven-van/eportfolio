import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react'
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

// The laptop in grid units: a 13 x 7 base, and a 13 x 7 lid hinged on the back-top edge of the
// base. The scene is centred on the base, so that edge sits at y = 3, z = -3.
const COLS = 13
const BASE_ROWS = 7
const LID_ROWS = 7
const HINGE = { y: 3, z: -3 }
const LID_OPEN_DEG = 12
// Inside the lid bezel (11 x 5), top row first: 1 = lit pixel. The ">_" prompt is centred: 3 columns either side.
const DISPLAY = ['00000000000', '00010000000', '00001000000', '00010011000', '00000000000']
const TAG_DEPTH = 4
// Voxels the tag does not use stay close, so they never cross the hero text.
const SCATTER: ScatterRange = [2, 6]

// Entrance, in ms: the base drops in front row first, the lid fades in closed and opens,
// then the screen pixels light up one by one.
const BASE_START = 120
const ROW_STAGGER = 50
const LID_OPEN_AT = 760
const LID_OPEN_MS = 600
const BOOT_AT = LID_OPEN_AT + LID_OPEN_MS + 60
const BOOT_STAGGER = 50
const PIXEL_ON_MS = 120

type Kind = 'key' | 'key-alt' | 'pad' | 'screen' | 'lit'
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
const BASE = PARTS.filter((p) => !p.lid)
const LID = PARTS.filter((p) => p.lid)
const LAYOUTS = [PARTS.map((p) => p.home), tagLayout(PARTS)]
const RIG_STYLE = { '--cols': COLS } as CSSProperties
const LID_STYLE = {
  '--hinge-y': HINGE.y,
  '--hinge-z': HINGE.z,
  '--lid-deg': `${LID_OPEN_DEG}deg`,
  '--lid-at': `${LID_OPEN_AT}ms`,
  '--lid-ms': `${LID_OPEN_MS}ms`,
  '--pixel-ms': `${PIXEL_ON_MS}ms`,
} as CSSProperties

const voxelStyle = ({ home, delay }: Part) =>
  ({ '--x': home.x, '--y': home.y, '--z': home.z, '--d': `${delay}ms` }) as CSSProperties

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Lean toward the pointer, in degrees at the edge of the viewport, and the share of the gap
// closed per 60 Hz frame (scaled to the real frame time, so 120 Hz screens ease the same).
const LEAN_X_DEG = 5
const LEAN_Y_DEG = 12
const LEAN_EASE = 0.08
const FRAME_MS = 1000 / 60
const clamp = (v: number) => Math.min(1, Math.max(-1, v))

// The laptop leans toward the pointer, on devices with a fine pointer and motion allowed.
// The target is the pointer's offset from the laptop's centre, a viewport half being 1; it
// returns to 0 when the pointer leaves the window or the laptop is off screen.
function useLean(sceneRef: RefObject<HTMLElement | null>, stageRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scene = sceneRef.current
    const stage = stageRef.current
    if (!scene || !stage) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion()) return

    const pointer = { x: 0, y: 0, inside: false }
    const target = { x: 0, y: 0 }
    const lean = { x: 0, y: 0 }
    let frame = 0
    let last = 0
    let stale = false
    // The laptop's box is read once per frame, before the frame's write, never per pointer event.
    const aimAtPointer = () => {
      const rect = scene.getBoundingClientRect()
      const onScreen = pointer.inside && rect.bottom > 0 && rect.top < window.innerHeight
      target.x = onScreen ? clamp((pointer.x - rect.left - rect.width / 2) / (window.innerWidth / 2)) : 0
      target.y = onScreen ? clamp((pointer.y - rect.top - rect.height / 2) / (window.innerHeight / 2)) : 0
    }
    const tick = (now: number) => {
      if (stale) {
        stale = false
        aimAtPointer()
      }
      const k = 1 - (1 - LEAN_EASE) ** (Math.max(0, now - last) / FRAME_MS)
      last = now
      lean.x += (target.x - lean.x) * k
      lean.y += (target.y - lean.y) * k
      stage.style.transform = `rotateX(${(lean.y * LEAN_X_DEG).toFixed(2)}deg) rotateY(${(lean.x * LEAN_Y_DEG).toFixed(2)}deg)`
      const moving = Math.abs(target.x - lean.x) + Math.abs(target.y - lean.y) > 0.001
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      stale = true
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.inside = true
      wake()
    }
    const onOut = (event: PointerEvent) => {
      if (event.relatedTarget) return
      pointer.inside = false
      wake()
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerout', onOut)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onOut)
      cancelAnimationFrame(frame)
    }
  }, [sceneRef, stageRef])
}

// A voxel laptop that opens on load and leans toward the pointer; a click reshapes it into
// "</>" and back. Hidden faces are culled only once the laptop has settled, so cubes in flight
// never show a missing side; the lid opens in one piece, so its own are culled from the start.
// The entrance animations only apply while entering: a click, or `skip`, then ends them at once.
export function HeroLaptop({ skip }: { skip: boolean }) {
  const ui = useUi()
  const { sceneRef, morphTo } = useVoxelMorph<HTMLButtonElement>(LAYOUTS, SCATTER)
  const stageRef = useRef<HTMLSpanElement>(null)
  const [tag, setTag] = useState(false)
  const [phase, setPhase] = useState<'entering' | 'settled' | 'morphing'>('entering')
  useLean(sceneRef, stageRef)

  useEffect(() => {
    const scene = sceneRef.current
    if (phase !== 'entering' || !scene) return
    let current = true
    const entrance = scene.getAnimations({ subtree: true }).map((animation) => animation.finished)
    // settled whether they all finish or some are cancelled
    Promise.allSettled(entrance).then(() => {
      if (current) setPhase('settled')
    })
    return () => {
      current = false
    }
  }, [phase, sceneRef])

  // The tag has no covered faces to cull: only the way back to the laptop settles.
  useEffect(() => {
    if (phase !== 'morphing' || tag) return
    const timer = window.setTimeout(() => setPhase('settled'), reducedMotion() ? 0 : MORPH_MS)
    return () => window.clearTimeout(timer)
  }, [phase, tag])

  // The voxels leave in a wave from the clicked point, or from the centre with the keyboard.
  const toggle = (event: MouseEvent) => {
    setTag(!tag)
    setPhase('morphing')
    morphTo(tag ? 0 : 1, event.detail > 0 ? { x: event.clientX, y: event.clientY } : undefined)
  }

  return (
    <button
      ref={sceneRef}
      type="button"
      className={`hero-laptop__toggle is-${skip && phase === 'entering' ? 'settled' : phase}`}
      aria-pressed={tag}
      aria-label={ui.heroLaptopMorph}
      onClick={toggle}
    >
      <span className="hero-laptop__rig" style={RIG_STYLE}>
        <span ref={stageRef} className="hero-laptop__stage">
          {BASE.map((part, i) => (
            <Voxel key={i} culled={part.culled} kind={part.kind} style={voxelStyle(part)} />
          ))}
          <span className="hero-laptop__lid" style={LID_STYLE}>
            {LID.map((part, i) => (
              <Voxel key={i} culled={part.culled} kind={part.kind} style={voxelStyle(part)} />
            ))}
          </span>
        </span>
      </span>
    </button>
  )
}
