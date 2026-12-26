import { useMotionGate } from '../hooks/useMotionGate'
import { Cat } from './Cat'
import { CAT_NARROW_QUERY } from '../pixel/catBitmap'

// The cat asleep on the footer's top border, once it has drawn the lines of the section titles
// (see SectionHead): it is away while one of them is being drawn.
export function ScrollCat() {
  const active = useMotionGate(CAT_NARROW_QUERY)
  if (!active) return null

  return (
    <div className="scroll-cat" aria-hidden="true">
      <div className="scroll-cat__bed">
        <span className="scroll-cat__z">z</span>
        <span className="scroll-cat__z">z</span>
        <Cat />
      </div>
    </div>
  )
}
