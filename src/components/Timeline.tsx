import type { CSSProperties, ReactNode } from 'react'

// The line running along a pinned scene, one dot per step; useScrollStage fills it.
export function Timeline({ count, children }: { count: number; children: ReactNode }) {
  return (
    <div className="timeline">
      <div className="timeline__spine" aria-hidden="true">
        <span className="timeline__spine-fill" />
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className="timeline__dot" style={{ '--dot-pos': i / (count - 1) } as CSSProperties} />
        ))}
      </div>
      {children}
    </div>
  )
}
