import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

export function SectionHead({ id, children }: { id: string; children: ReactNode }) {
  const { ref, inView } = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={`section-head${inView ? ' is-in-view' : ''}`}>
      <span className="section-head__rule" aria-hidden="true" />
      <h2 id={id}>{children}</h2>
    </div>
  )
}
