import type { CSSProperties } from 'react'

const FACES = ['front', 'top', 'left', 'right'] as const
const CLOSED_FACES = [...FACES, 'back', 'bottom'] as const
export type VoxelFace = (typeof CLOSED_FACES)[number]

// One cube of a voxel sculpture, placed by --x/--y/--z on its rig (see .vox in page.css).
// `closed` adds the back and bottom faces, for sculptures seen from every side.
// `culled` faces get a class so a scene can hide them while they are covered by neighbours.
export function Voxel({
  className,
  closed = false,
  culled,
  kind,
  style,
}: {
  className?: string
  closed?: boolean
  culled?: readonly VoxelFace[]
  kind?: string
  style?: CSSProperties
}) {
  return (
    <span className={['vox', closed && 'vox--closed', className].filter(Boolean).join(' ')} data-kind={kind} style={style}>
      <span className="vox__cube">
        {(closed ? CLOSED_FACES : FACES).map((face) => (
          <span
            key={face}
            className={`vox__face vox__face--${face}${culled?.includes(face) ? ' vox__face--culled' : ''}`}
          />
        ))}
      </span>
    </span>
  )
}
