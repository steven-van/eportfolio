import type { ReactNode } from 'react'
import { useReveal } from '../hooks/useReveal'

export function SectionHead({ id, icon, children }: { id: string; icon: string; children: ReactNode }) {
  const { ref, inView } = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={`section-head${inView ? ' is-in-view' : ''}`}>
      <span className="section-head__rule" aria-hidden="true" />
      <h2 id={id}>
        <svg className="icon" width="32" height="32" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`} />
        </svg>
        <span>{children}</span>
      </h2>
    </div>
  )
}
