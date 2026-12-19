import { useEffect, useId, useRef, useState, type AnimationEvent, type MouseEvent } from 'react'
import { useUi } from '../hooks/useUi'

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
  const [closing, setClosing] = useState(false)

  function requestClose() {
    setClosing(true)
  }

  useEffect(() => {
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setClosing(true)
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
  }, [])

  function stopPropagation(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
  }

  function onCardAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (closing && event.animationName === 'modal-rise-out') onClose()
  }

  return (
    <div className={`skills-modal${closing ? ' is-closing' : ''}`} onClick={requestClose}>
      <div
        className="skills-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={stopPropagation}
        onAnimationEnd={onCardAnimationEnd}
      >
        <div className="skills-modal__head">
          <h3 id={titleId}>{category}</h3>
          <button ref={closeRef} type="button" className="skills-modal__close" onClick={requestClose} aria-label={ui.skillsClose}>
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
