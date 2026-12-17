import { useMotionGate } from '../hooks/useMotionGate'
import { CAT_BITMAP } from './catBitmap'

const NARROW_QUERY = '(max-width: 74.9375rem)'

const CAT_PIXELS = CAT_BITMAP.flatMap((row, y) =>
  [...row].flatMap((cell, x) => (cell === '0' ? [] : [{ x, y, eye: cell === '2' }])),
)

export function ScrollCat() {
  const active = useMotionGate(NARROW_QUERY)
  if (!active) return null

  return (
    <div className="scroll-cat" aria-hidden="true">
      <svg className="scroll-cat__art" viewBox="0 0 11 8" shapeRendering="crispEdges">
        {CAT_PIXELS.map(({ x, y, eye }) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            className={eye ? 'scroll-cat__pixel scroll-cat__pixel--eye' : 'scroll-cat__pixel'}
          />
        ))}
      </svg>
    </div>
  )
}
