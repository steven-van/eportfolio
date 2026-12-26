import { useEffect, useRef, type ReactNode } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useMotionGate } from '../hooks/useMotionGate'
import { lineProgress } from '../utils/lineProgress'
import { REDUCED_MOTION_QUERY } from '../utils/motion'
import { scrubOnScroll } from '../utils/scrub'
import { Cat } from './Cat'
import { CAT_NARROW_QUERY } from '../pixel/catBitmap'

// A section title under its line. As the section scrolls in, a cat runs from left to right and draws
// the line behind it (`--line-t`, see section.css); on narrow screens the line draws itself.
export function SectionHead({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const drawn = !useMediaQuery(REDUCED_MOTION_QUERY)
  const withCat = useMotionGate(CAT_NARROW_QUERY)

  useEffect(() => {
    const head = ref.current
    if (!drawn || !head) return
    let last = 0
    const stop = scrubOnScroll(
      () => {
        const leftToScroll = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
        return lineProgress(head.getBoundingClientRect().top, window.innerHeight, leftToScroll)
      },
      (t) => {
        head.style.setProperty('--line-t', t.toFixed(4))
        head.classList.toggle('is-drawing', t > 0 && t < 1)
        // the cat turns around when the page scrolls back up
        if (t !== last) head.classList.toggle('is-undrawing', t < last)
        last = t
      },
    )
    return () => {
      stop()
      head.style.removeProperty('--line-t')
      head.classList.remove('is-drawing', 'is-undrawing')
    }
  }, [drawn])

  return (
    <div ref={ref} className="section-head">
      <span className="section-head__rule" aria-hidden="true" />
      {withCat && (
        <span className="section-head__runner" aria-hidden="true">
          <span className="section-head__cat">
            <Cat />
          </span>
        </span>
      )}
      <h2 id={id}>{children}</h2>
    </div>
  )
}
