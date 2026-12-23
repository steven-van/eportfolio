import { useEffect, useState } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Types `text` out, starting `start` ms after mount, one character every `step` ms.
// Only two text runs are drawn: the typed part, and the rest kept in place but invisible, so
// lines never reflow while it types and no per-letter animation runs. Screen readers get the
// whole text at once; once typed it is plain text, so a language switch afterwards shows the
// new text straight away.
export function TypedText({ text, start, step }: { text: string; start: number; step: number }) {
  const [born] = useState(() => performance.now())
  const [count, setCount] = useState(0)
  const [typed, setTyped] = useState(reducedMotion)
  const chars = [...text]

  useEffect(() => {
    if (typed) return
    const total = chars.length
    let frame = 0
    const tick = (now: number) => {
      const n = Math.floor((now - born - start) / step) + 1
      if (n >= total) return setTyped(true)
      setCount(Math.max(0, n))
      frame = requestAnimationFrame(tick)
    }
    // sleep until the first character is due, then follow the clock frame by frame
    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(tick)
    }, born + start - performance.now())
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [typed, chars.length, born, start, step])

  if (typed) return text

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.slice(0, count).join('')}
        <span className="typed-rest">{chars.slice(count).join('')}</span>
      </span>
    </>
  )
}
