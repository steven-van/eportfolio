import { useEffect, useRef, useState } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'

export function ContactButton() {
  const { profile } = useCv()
  const ui = useUi()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleClick() {
    const write = navigator.clipboard?.writeText(profile.email)
    if (!write) return
    write
      .then(() => {
        setCopied(true)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setCopied(false), 2000)
      })
      .catch(() => {})
  }

  return (
    <a className="key key--primary" href={`mailto:${profile.email}`} onClick={handleClick}>
      <span className="contact-button__label">
        <span className={copied ? 'is-hidden' : undefined}>{ui.contact}</span>
        <span className={copied ? undefined : 'is-hidden'} aria-hidden="true">
          {ui.contactCopied}
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? ui.contactCopied : ''}
      </span>
    </a>
  )
}
