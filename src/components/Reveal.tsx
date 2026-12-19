import type { ElementType, ReactNode, CSSProperties } from 'react'
import { useReveal } from '../hooks/useReveal'

export function Reveal({
  children,
  as: Tag = 'div',
  index = 0,
  className = '',
}: {
  children: ReactNode
  as?: ElementType
  index?: number
  className?: string
}) {
  const { ref, inView } = useReveal<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal${inView ? ' is-in-view' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--i': index } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
