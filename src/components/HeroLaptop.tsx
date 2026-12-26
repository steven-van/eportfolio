import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { useLean } from '../hooks/useLean'
import { useUi } from '../hooks/useUi'
import { MORPH_MS, useVoxelMorph } from '../hooks/useVoxelMorph'
import { prefersReducedMotion } from '../utils/motion'
import {
  BASE,
  COLS,
  HINGE,
  LAYOUTS,
  LID,
  LID_OPEN_AT,
  LID_OPEN_DEG,
  LID_OPEN_MS,
  PIXEL_ON_MS,
  SCATTER,
  type Part,
} from '../voxel/laptopModel'
import { Voxel } from './Voxel'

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
    const timer = window.setTimeout(() => setPhase('settled'), prefersReducedMotion() ? 0 : MORPH_MS)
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
