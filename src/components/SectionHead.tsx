import type { ReactNode } from 'react'

export function SectionHead({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className="section-head">
      <span className="section-head__rule" aria-hidden="true" />
      <h2 id={id}>{children}</h2>
    </div>
  )
}
