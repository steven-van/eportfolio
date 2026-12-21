import type { CSSProperties, Ref } from 'react'
import { WORD_ROWS } from './voxelFont'

// Margin, in grid units, kept around the widest word so the perspective never clips it.
const SIDE_MARGIN = 3

// Decorative: the active company's name, sculpted in voxels. Only shown in the pinned scene.
export function ExperienceVoxels({
  sceneRef,
  poolSize,
  maxWidth,
}: {
  sceneRef: Ref<HTMLDivElement>
  poolSize: number
  maxWidth: number
}) {
  return (
    <div
      ref={sceneRef}
      className="exp-word"
      aria-hidden="true"
      style={{ '--word-cols': maxWidth + SIDE_MARGIN, '--word-rows': WORD_ROWS } as CSSProperties}
    >
      <div className="exp-word__rig">
        {Array.from({ length: poolSize }, (_, i) => (
          <span key={i} className="exp-vox is-off">
            <span className="exp-vox__cube">
              <span className="exp-vox__face exp-vox__face--front" />
              <span className="exp-vox__face exp-vox__face--top" />
              <span className="exp-vox__face exp-vox__face--left" />
              <span className="exp-vox__face exp-vox__face--right" />
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
