import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage } from '../hooks/useScrollStage'
import { PinStage } from './PinStage'
import { SectionCurtain } from './SectionCurtain'

export function Education() {
  const { education } = useCv()
  const ui = useUi()
  const { ref, active } = useScrollStage<HTMLDivElement>(education.length, 'stack')

  return (
    <section className="section" aria-labelledby="education-head">
      <SectionCurtain />
      <div className="container">
        <PinStage
          innerRef={ref}
          active={active}
          count={education.length}
          headingId="education-head"
          icon="icon-grad"
          heading={ui.headingEducation}
          stack
        >
          {education.map((item) => (
            <article className="edu-row" data-stage-item key={item.degree}>
              <h3>{item.degree}</h3>
              <p className="edu-row__school">{item.school}</p>
              <p className="edu-row__period num">{item.period}</p>
            </article>
          ))}
        </PinStage>
      </div>
    </section>
  )
}
