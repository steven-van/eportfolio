import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Types `text` out, starting `start` ms after mount, one character every `step` ms.
// The clock is an animation without a target: the browser starts it with the CSS animations of the
// same frame, so the typing stays in step with them even when the first paint is slow.
// Only two text runs are drawn: the typed part, and the rest kept in place but invisible, so
// lines never reflow while it types and no per-letter animation runs. Screen readers get the
// whole text at once; once typed it is plain text, so a language switch afterwards shows the
// new text straight away. `skip` shows the whole text at once.
export function TypedText({ text, start, step, skip }: { text: string; start: number; step: number; skip: boolean }) {
  const clock = useRef<Animation>(null)
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(reducedMotion)
  const typed = done || skip
  const chars = [...text]

  useLayoutEffect(() => {
    if (typed) return
    const animation = new Animation(new KeyframeEffect(null, null, { duration: 1000, iterations: Infinity }))
    animation.play()
    clock.current = animation
    return () => animation.cancel()
  }, [typed])

  useEffect(() => {
    if (typed) return
    const total = chars.length
    let frame = 0
    const elapsed = () => Number(clock.current?.currentTime ?? 0)
    const tick = () => {
      const n = Math.floor((elapsed() - start) / step) + 1
      if (n >= total) return setDone(true)
      setCount(Math.max(0, n))
      frame = requestAnimationFrame(tick)
    }
    // sleep until the first character is due, then follow the clock frame by frame
    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(tick)
    }, start - elapsed())
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [typed, chars.length, start, step])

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
