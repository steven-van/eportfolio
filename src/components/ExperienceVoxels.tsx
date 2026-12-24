import type { CSSProperties, Ref } from 'react'

// Decorative: the active company's name, sculpted in voxels. Only shown in the pinned scene.
export function ExperienceVoxels({
  canvasRef,
  box,
}: {
  canvasRef: Ref<HTMLCanvasElement>
  box: { cols: number; rows: number; bleed: number }
}) {
  return (
    <div
      className="exp-word"
      aria-hidden="true"
      style={{ '--word-cols': box.cols, '--word-rows': box.rows, '--word-bleed': box.bleed } as CSSProperties}
    >
      <canvas ref={canvasRef} className="exp-word__canvas" />
    </div>
  )
}
