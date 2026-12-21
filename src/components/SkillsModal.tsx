import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type TransitionEvent,
} from 'react'
import { useUi } from '../hooks/useUi'

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function SkillsModal({
  category,
  items,
  trigger,
  onClose,
}: {
  category: string
  items: string[]
  trigger: HTMLElement | null
  onClose: () => void
}) {
  const ui = useUi()
  const titleId = useId()
  const cardRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pointerDownOnOverlay = useRef(false)
  const openedRef = useRef(false)
  const closedRef = useRef(false)
  const [active, setActive] = useState(false)

  const finishClose = useCallback(() => {
    if (closedRef.current) return
    closedRef.current = true
    onClose()
  }, [onClose])

  useEffect(() => {
    const id = requestAnimationFrame(() => setActive(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (active) {
      openedRef.current = true
      return
    }
    if (!openedRef.current) return
    const id = window.setTimeout(finishClose, 500)
    return () => window.clearTimeout(id)
  }, [active, finishClose])

  useLayoutEffect(() => {
    const card = cardRef.current
    if (!card || !trigger) return
    const cardRect = card.getBoundingClientRect()
    const triggerRect = trigger.getBoundingClientRect()
    if (!cardRect.width || !cardRect.height) return
    const x = ((triggerRect.left + triggerRect.width / 2 - cardRect.left) / cardRect.width) * 100
    const y = ((triggerRect.top + triggerRect.height / 2 - cardRect.top) / cardRect.height) * 100
    card.style.transformOrigin = `${x}% ${y}%`
  }, [trigger])

  useEffect(() => {
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (openedRef.current) setActive(false)
        else finishClose()
        return
      }
      if (event.key !== 'Tab') return
      const focusables = cardRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE)
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const current = document.activeElement
      const outside = !cardRef.current?.contains(current)
      if (event.shiftKey) {
        if (outside || current === first) {
          event.preventDefault()
          last.focus()
        }
      } else if (outside || current === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [finishClose])

  function onOverlayPointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerDownOnOverlay.current = event.target === event.currentTarget
  }

  function onOverlayClick(event: MouseEvent<HTMLDivElement>) {
    if (pointerDownOnOverlay.current && event.target === event.currentTarget) setActive(false)
    pointerDownOnOverlay.current = false
  }

  function onCardTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (active) return
    if (event.target !== cardRef.current || event.propertyName !== 'opacity') return
    finishClose()
  }

  return (
    <div
      className={`skills-modal${active ? ' is-open' : ''}`}
      onPointerDown={onOverlayPointerDown}
      onClick={onOverlayClick}
    >
      <div
        ref={cardRef}
        className="skills-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onTransitionEnd={onCardTransitionEnd}
      >
        <div className="skills-modal__head">
          <h3 id={titleId}>{category}</h3>
          <button ref={closeRef} type="button" className="skills-modal__close" onClick={() => setActive(false)} aria-label={ui.skillsClose}>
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
