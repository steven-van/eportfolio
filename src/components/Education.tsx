import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage, stackItemStyle } from '../hooks/useScrollStage'
import { PinStage } from './PinStage'

export function Education() {
  const { education } = useCv()
  const ui = useUi()
  const { ref, active, progress } = useScrollStage<HTMLDivElement>(education.length)

  return (
    <section className="section" aria-labelledby="education-head">
      <div className="container">
        <PinStage
          innerRef={ref}
          active={active}
          progress={progress}
          count={education.length}
          headingId="education-head"
          icon="icon-grad"
          heading={ui.headingEducation}
          stack
        >
          {education.map((item, i) => (
            <article className="edu-row" key={item.degree} style={stackItemStyle(active, progress, i)}>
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
