import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage } from '../hooks/useScrollStage'
import { PinStage } from './PinStage'
import { SectionCurtain } from './SectionCurtain'

export function Experience() {
  const { experiences } = useCv()
  const ui = useUi()
  const { ref, active } = useScrollStage<HTMLDivElement>(experiences.length, 'overlay')

  return (
    <section className="section" aria-labelledby="experience-head">
      <SectionCurtain />
      <div className="container">
        <PinStage
          innerRef={ref}
          active={active}
          count={experiences.length}
          headingId="experience-head"
          icon="icon-briefcase"
          heading={ui.headingExperience}
        >
          {experiences.map((exp) => (
            <article className="exp-row" data-stage-item key={exp.company}>
              <div>
                <h3>{exp.title}</h3>
                <p className="exp-row__company">{exp.company}</p>
                <p className="exp-row__contract">{exp.contract}</p>
                <p className="exp-row__period num">{exp.period}</p>
              </div>
              <div>
                <ul className="exp-row__points">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <ul className="stack">
                  {exp.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </PinStage>
      </div>
    </section>
  )
}
