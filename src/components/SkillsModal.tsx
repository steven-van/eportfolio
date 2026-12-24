import { useId, useRef, type MouseEvent, type PointerEvent, type RefObject } from 'react'
import { useUi } from '../hooks/useUi'

// A native modal dialog, opened by its owner with `ref.showModal()`: the browser keeps the focus
// inside, closes it on Escape and gives the focus back to the button that opened it. It stays
// mounted, so its content is still there while it fades out (see .skills-modal).
export function SkillsModal({
  ref,
  category,
  items,
}: {
  ref: RefObject<HTMLDialogElement | null>
  category: string
  items: string[]
}) {
  const ui = useUi()
  const titleId = useId()
  // The dialog covers the screen behind its card. A press that starts in the card and ends
  // outside (a text selection) must not close it.
  const pressedOutside = useRef(false)

  function onPointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressedOutside.current = event.target === event.currentTarget
  }

  function onClick(event: MouseEvent<HTMLDialogElement>) {
    if (pressedOutside.current && event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <dialog ref={ref} className="skills-modal" aria-labelledby={titleId} onPointerDown={onPointerDown} onClick={onClick}>
      <div className="skills-modal__card">
        <div className="skills-modal__head">
          <h3 id={titleId}>{category}</h3>
          <button
            type="button"
            className="skills-modal__close"
            onClick={() => ref.current?.close()}
            aria-label={ui.skillsClose}
          >
            [x]
          </button>
        </div>
        <ul className="stack">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
