import { CAT_BITMAP } from '../pixel/catBitmap'
import { pixelPath } from '../pixel/pixelPath'

const BODY = pixelPath(CAT_BITMAP, '12')
const EYES = pixelPath(CAT_BITMAP, '2')

// The pixel cat, drawn for the companion (ScrollCat) and for the section titles (SectionHead).
export function Cat() {
  return (
    <svg className="cat" viewBox="0 0 11 8" shapeRendering="crispEdges">
      <path d={BODY} />
      <path className="cat__eyes" d={EYES} />
    </svg>
  )
}
