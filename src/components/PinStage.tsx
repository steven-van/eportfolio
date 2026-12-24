import type { ReactNode, Ref } from 'react'
import { SectionHead } from './SectionHead'

// The shell of a pinned scroll scene (see useScrollStage): one viewport of scroll per step.
export function PinStage({
  innerRef,
  active,
  count,
  headingId,
  heading,
  children,
}: {
  innerRef: Ref<HTMLDivElement>
  active: boolean
  count: number
  headingId: string
  heading: string
  children: ReactNode
}) {
  return (
    <div
      ref={innerRef}
      className={`pin-stage${active ? ' pin-stage--active' : ''}`}
      style={active ? { height: `${count * 100}vh` } : undefined}
    >
      <div className="pin-stage__inner">
        <SectionHead id={headingId}>{heading}</SectionHead>
        {children}
      </div>
    </div>
  )
}
