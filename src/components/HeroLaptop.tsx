import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { useLean } from '../hooks/useLean'
import { useUi } from '../hooks/useUi'
import { CANVAS_COLS, CANVAS_ROWS, useVoxelLaptop } from '../hooks/useVoxelLaptop'

const CANVAS_STYLE = { '--canvas-cols': CANVAS_COLS, '--canvas-rows': CANVAS_ROWS } as CSSProperties

// A voxel laptop that opens on load and leans toward the pointer; a click reshapes it into
// "</>" and back. A click, or `skip`, ends its entrance at once.
export function HeroLaptop({ skip }: { skip: boolean }) {
  const ui = useUi()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const { canvasRef, morphTo, leanTo } = useVoxelLaptop(skip)
  const [tag, setTag] = useState(false)
  useLean(buttonRef, leanTo)

  // The voxels leave in a wave from the clicked point, or from the centre with the keyboard.
  const toggle = (event: MouseEvent) => {
    setTag(!tag)
    morphTo(tag ? 'laptop' : 'tag', event.detail > 0 ? { x: event.clientX, y: event.clientY } : undefined)
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="hero-laptop__toggle"
      aria-pressed={tag}
      aria-label={ui.heroLaptopMorph}
      onClick={toggle}
    >
      <canvas ref={canvasRef} className="hero-laptop__canvas" style={CANVAS_STYLE} aria-hidden="true" />
    </button>
  )
}
