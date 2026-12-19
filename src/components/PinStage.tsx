import type { CSSProperties, ReactNode, Ref } from 'react'
import { SectionHead } from './SectionHead'

export function PinStage({
  innerRef,
  active,
  count,
  headingId,
  icon,
  heading,
  stack = false,
  children,
}: {
  innerRef: Ref<HTMLDivElement>
  active: boolean
  count: number
  headingId: string
  icon: string
  heading: string
  stack?: boolean
  children: ReactNode
}) {
  const last = count - 1
  return (
    <div
      ref={innerRef}
      className={`pin-stage${active ? ' pin-stage--active' : ''}`}
      style={active ? { height: `${count * 100}vh` } : undefined}
    >
      <div className="pin-stage__inner">
        <SectionHead id={headingId} icon={icon}>
          {heading}
        </SectionHead>
        <div className="timeline">
          <div className="timeline__spine" aria-hidden="true">
            <span className="timeline__spine-fill" />
            {Array.from({ length: count }, (_, i) => (
              <span
                key={i}
                className="timeline__dot"
                style={{ '--dot-pos': i / last } as CSSProperties}
              />
            ))}
          </div>
          <div className={`pin-stage__viewport pin-stage__viewport--${stack ? 'stack' : 'overlay'}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
