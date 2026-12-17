import { useScrollCompanion } from '../hooks/useScrollCompanion'
import { CAT_BITMAP } from './catBitmap'

const SECTION_IDS = ['experience-head', 'skills-head', 'education-head', 'profile-head']

const CAT_PIXELS = CAT_BITMAP.flatMap((row, y) =>
  [...row].flatMap((cell, x) => (cell === '0' ? [] : [{ x, y, eye: cell === '2' }])),
)

export function ScrollCat() {
  const { active, progress, activeIndex } = useScrollCompanion(SECTION_IDS)
  if (!active) return null

  return (
    <div
      className="scroll-cat"
      style={{ transform: `translateY(calc(8vh + ${(progress * 76).toFixed(2)}vh))` }}
      aria-hidden="true"
    >
      <div key={activeIndex} className={`scroll-cat__perch${activeIndex >= 0 ? ' is-active' : ''}`}>
        <div className="scroll-cat__land">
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
      </div>
    </div>
  )
}
