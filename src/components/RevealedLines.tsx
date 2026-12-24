import { useEffect, useRef, useState } from 'react'
import { easingToken, prefersReducedMotion, startAnimationTimer } from '../utils/motion'

const LINE_MS = 280
const LINE_STAGGER = 60
// Lines share this stagger at most, so a narrow screen (more lines) does not take longer.
const STAGGER_TOTAL = 120
// Time for every line to land.
export const LINES_MS = LINE_MS + STAGGER_TOTAL

// Shows `text` line by line, starting `start` ms after mount. Lines are read from the layout when
// the reveal starts, so they match the current width and font. Same contract as TypedText: screen
// readers get the whole text at once, `skip` shows it straight away, and it ends as plain text.
export function RevealedLines({ text, start, skip }: { text: string; start: number; skip: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [done, setDone] = useState(prefersReducedMotion)
  const plain = done || skip

  useEffect(() => {
    const box = ref.current
    if (plain || !box) return
    let reveals: Animation[] = []

    function reveal(words: HTMLElement[]) {
      const tops = [...new Set(words.map((word) => word.offsetTop))]
      const stagger = Math.min(LINE_STAGGER, STAGGER_TOTAL / Math.max(1, tops.length - 1))
      const easing = easingToken('--ease-out')
      reveals = words.map((word) =>
        word.animate(
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: LINE_MS, delay: tops.indexOf(word.offsetTop) * stagger, easing, fill: 'both' },
        ),
      )
      return Promise.all(reveals.map((animation) => animation.finished))
    }

    const wait = startAnimationTimer({ duration: start })
    wait.finished
      .then(() => reveal([...box.children] as HTMLElement[]))
      .then(() => setDone(true))
      .catch(() => {}) // cancelled
    return () => {
      wait.cancel()
      reveals.forEach((animation) => animation.cancel())
    }
  }, [plain, start, text])

  if (plain) return text

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} className="revealed-lines" aria-hidden="true">
        {text.split(' ').flatMap((word, i) => [i > 0 && ' ', <span key={i}>{word}</span>])}
      </span>
    </>
  )
}
