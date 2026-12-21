import type { CSSProperties } from 'react'
import type { Education as EducationItem } from '../data/cv'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage } from '../hooks/useScrollStage'
import { SectionCurtain } from './SectionCurtain'
import { SectionHead } from './SectionHead'

// The list is newest-first; the staircase and the reveal build up from the oldest degree.
// Both are scrubbed by the progress of the pinned scroll stage (`--stage-t`), see page.css.
const stepOf = (index: number, count: number) => count - 1 - index

// Decorative isometric staircase: one slab per degree, oldest on the lowest step.
function EduStairs({ items }: { items: EducationItem[] }) {
  return (
    <div className="edu-stairs" aria-hidden="true">
      <div className="edu-stairs__rig">
        {items.map((item, i) => (
          <div
            className={`edu-slab${i === 0 ? ' is-current' : ''}`}
            key={item.degree}
            style={{ '--step': stepOf(i, items.length) } as CSSProperties}
          >
            <span className="edu-slab__face edu-slab__face--back" />
            <span className="edu-slab__face edu-slab__face--left" />
            <span className="edu-slab__face edu-slab__face--front" />
            <span className="edu-slab__face edu-slab__face--right" />
            <span className="edu-slab__face edu-slab__face--top">{item.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Education() {
  const { education } = useCv()
  const ui = useUi()
  const count = education.length
  const { ref, active } = useScrollStage<HTMLDivElement>(count, { scrub: true })

  return (
    <section className="section" aria-labelledby="education-head">
      <SectionCurtain />
      <div className="container">
        <div
          ref={ref}
          className={`pin-stage${active ? ' pin-stage--active' : ''}`}
          style={active ? { height: `${count * 100}vh` } : undefined}
        >
          <div className="pin-stage__inner">
            <SectionHead id="education-head" icon="icon-grad">
              {ui.headingEducation}
            </SectionHead>
            <div className="edu-stage" style={{ '--count': count } as CSSProperties}>
              <EduStairs items={education} />
              <div className="edu-list">
                {education.map((item, i) => (
                  <article
                    className={`edu-row${i === 0 ? ' is-current' : ''}`}
                    key={item.degree}
                    style={{ '--step': stepOf(i, count) } as CSSProperties}
                  >
                    <h3>{item.degree}</h3>
                    <p className="edu-row__school">{item.school}</p>
                    <p className="edu-row__period num">{item.period}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
