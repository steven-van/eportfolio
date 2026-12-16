import { useEffect, useId, useRef, type MouseEvent } from 'react'
import { useUi } from '../hooks/useCv'

export function SkillsModal({
  category,
  items,
  onClose,
}: {
  category: string
  items: string[]
  onClose: () => void
}) {
  const ui = useUi()
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  function stopPropagation(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
  }

  return (
    <div className="skills-modal" onClick={onClose}>
      <div className="skills-modal__card" role="dialog" aria-modal="true" aria-labelledby={titleId} onClick={stopPropagation}>
        <div className="skills-modal__head">
          <h3 id={titleId}>{category}</h3>
          <button ref={closeRef} type="button" className="skills-modal__close" onClick={onClose} aria-label={ui.skillsClose}>
            [x]
          </button>
        </div>
        <ul className="stack">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
