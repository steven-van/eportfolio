import { useEffect, useState } from 'react'
import { useMotionGate } from '../hooks/useMotionGate'
import { CAT_BITMAP } from './catBitmap'

const NARROW_QUERY = '(max-width: 74.9375rem)'
// Distance kept from the bottom of the viewport: `bottom` of .scroll-cat (--space-md).
const FLOOR_PX = 16

const pixels = (match: (cell: string) => boolean) =>
  CAT_BITMAP.flatMap((row, y) => [...row].flatMap((cell, x) => (match(cell) ? [{ x, y }] : [])))
const BODY = pixels((cell) => cell !== '0')
const EYES = pixels((cell) => cell === '2')

// A cat that wanders along the bottom of the screen. It is sticky inside .page-body, so when the
// footer scrolls in, the cat ends up standing on its top border: there it stops and falls asleep.
export function ScrollCat() {
  const active = useMotionGate(NARROW_QUERY)
  const [asleep, setAsleep] = useState(false)

  useEffect(() => {
    if (!active) return
    const footer = document.querySelector('.footer')
    if (!footer) return
    const observer = new IntersectionObserver(([entry]) => setAsleep(entry.isIntersecting), {
      rootMargin: `0px 0px -${FLOOR_PX}px 0px`,
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [active])

  if (!active) return null

  return (
    <div className={`scroll-cat${asleep ? ' is-asleep' : ''}`} aria-hidden="true">
      <div className="scroll-cat__walk">
        <span className="scroll-cat__z">z</span>
        <span className="scroll-cat__z">z</span>
        <div className="scroll-cat__turn">
          <svg className="scroll-cat__art" viewBox="0 0 11 8" shapeRendering="crispEdges">
            {BODY.map(({ x, y }) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
            ))}
            {EYES.map(({ x, y }) => (
              <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className="scroll-cat__eye" />
            ))}
          </svg>
        </div>
      </div>
    </div>
  )
}
