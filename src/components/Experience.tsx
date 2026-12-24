import { useMemo } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useScrollStage } from '../hooks/useScrollStage'
import { useVoxelWord } from '../hooks/useVoxelWord'
import { ExperienceVoxels } from './ExperienceVoxels'
import { PinStage } from './PinStage'
import { Timeline } from './Timeline'

export function Experience() {
  const { experiences } = useCv()
  const ui = useUi()
  const companies = useMemo(() => experiences.map((exp) => exp.company), [experiences])
  const { canvasRef, onStep, box } = useVoxelWord(companies)
  const { ref, active } = useScrollStage<HTMLDivElement>(experiences.length, { onStep })

  return (
    <section className="section" id="experience" aria-labelledby="experience-head">
      <div className="container">
        <PinStage
          innerRef={ref}
          active={active}
          count={experiences.length}
          headingId="experience-head"
          heading={ui.headingExperience}
        >
          <Timeline count={experiences.length}>
            <div className="exp-stage">
              <ExperienceVoxels canvasRef={canvasRef} box={box} />
              <div className="exp-panel">
                {experiences.map((exp) => (
                  <article className="exp-row" data-stage-item key={exp.id}>
                    <div className="exp-row__body">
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
                          {exp.stack.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Timeline>
        </PinStage>
      </div>
    </section>
  )
}
