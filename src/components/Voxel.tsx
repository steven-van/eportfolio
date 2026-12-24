import type { CSSProperties } from 'react'

const FACES = ['front', 'top', 'left', 'right', 'back', 'bottom'] as const
export type VoxelFace = (typeof FACES)[number]

// One cube of a voxel sculpture, placed by --x/--y/--z on its rig (see .vox in page.css).
// `culled` faces get a class so a scene can hide them while they are covered by neighbours.
export function Voxel({
  culled,
  kind,
  style,
}: {
  culled?: readonly VoxelFace[]
  kind?: string
  style?: CSSProperties
}) {
  return (
    <span className="vox" data-kind={kind} style={style}>
      <span className="vox__cube">
        {FACES.map((face) => (
          <span
            key={face}
            className={`vox__face vox__face--${face}${culled?.includes(face) ? ' vox__face--culled' : ''}`}
          />
        ))}
      </span>
    </span>
  )
}
