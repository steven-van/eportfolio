import { CAT_BITMAP } from '../pixel/catBitmap'

const pixels = (match: (cell: string) => boolean) =>
  CAT_BITMAP.flatMap((row, y) => [...row].flatMap((cell, x) => (match(cell) ? [{ x, y }] : [])))
const BODY = pixels((cell) => cell !== '0')
const EYES = pixels((cell) => cell === '2')

// The pixel cat, drawn for the companion (ScrollCat) and for the section titles (SectionHead).
export function Cat() {
  return (
    <svg className="cat" viewBox="0 0 11 8" shapeRendering="crispEdges">
      {BODY.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
      ))}
      {EYES.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className="cat__eye" />
      ))}
    </svg>
  )
}
