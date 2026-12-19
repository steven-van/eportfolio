import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage, stageItemStyle } from '../hooks/useScrollStage'
import { PinStage } from './PinStage'

export function Experience() {
  const { experiences } = useCv()
  const ui = useUi()
  const { ref, active, progress } = useScrollStage<HTMLDivElement>(experiences.length)

  return (
    <section className="section" aria-labelledby="experience-head">
      <div className="container">
        <PinStage
          innerRef={ref}
          active={active}
          progress={progress}
          count={experiences.length}
          headingId="experience-head"
          icon="icon-briefcase"
          heading={ui.headingExperience}
        >
          {experiences.map((exp, i) => (
            <article className="exp-row" key={exp.company} style={stageItemStyle(active, progress, i)}>
              <div className="exp-row__meta">
                <h3>{exp.title}</h3>
                <p className="exp-row__company">{exp.company}</p>
                <p className="exp-row__contract">{exp.contract}</p>
                <p className="exp-row__period num">{exp.period}</p>
              </div>
              <div className="exp-row__body">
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
