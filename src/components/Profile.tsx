import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { Figure } from './Figure'
import { Greeting } from './Greeting'
import { SectionHead } from './SectionHead'

export function Profile() {
  const { languages, interests } = useCv()
  const ui = useUi()
  return (
    <section className="section" id="profile" aria-labelledby="profile-head">
      <div className="container">
        <SectionHead id="profile-head">{ui.headingProfile}</SectionHead>
        <div className="profile-body">
          <h3>{ui.profileLanguages}</h3>
          <dl className="languages">
            {languages.map(({ id, greeting, label, level, certifications }) => (
              <div key={id}>
                <dt>
                  <Greeting text={greeting} />
                  {label}
                </dt>
                {[level, ...certifications].map((fact) => (
                  <dd key={fact}>{fact}</dd>
                ))}
              </div>
            ))}
          </dl>
          <h3>{ui.profileInterests}</h3>
          <ul className="interests">
            {interests.map(({ id, label }) => (
              <li key={id}>
                <Figure id={id} />
                <span className="interests__label">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
