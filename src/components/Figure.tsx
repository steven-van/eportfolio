import type { CSSProperties } from 'react'
import type { InterestId } from '../data/cv'
import { FIGURES, FIGURE_SIZE } from '../pixel/figureBitmaps'
import { pixelPath } from '../pixel/pixelPath'

const STYLE = { '--cols': FIGURE_SIZE } as CSSProperties

// The pixel figure of an interest, decorative: its label stands under it. The two poses alternate
// on hover (see profile.css).
export function Figure({ id }: { id: InterestId }) {
  return (
    <svg
      className="figure"
      viewBox={`0 0 ${FIGURE_SIZE} ${FIGURE_SIZE}`}
      shapeRendering="crispEdges"
      style={STYLE}
      aria-hidden="true"
    >
      {FIGURES[id].map((bitmap, pose) => (
        <g key={pose} className="figure__pose">
          <path d={pixelPath(bitmap, '1')} />
          <path className="figure__gear" d={pixelPath(bitmap, '2')} />
        </g>
      ))}
    </svg>
  )
}
