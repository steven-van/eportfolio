import { useCv, useUi } from '../hooks/useCv'
import { Reveal } from './Reveal'
import { MatrixRain } from './MatrixRain'

export function Hero() {
  const { profile, currentRole } = useCv()
  const ui = useUi()

  return (
    <section className="hero" id="top">
      <MatrixRain />
      <div className="container hero__grid">
        <div className="hero__head">
          <p className="prompt" aria-hidden="true">
            <span className="type type--whoami">whoami</span>
          </p>
          <h1 className="type-wipe">
            {ui.heroHeadline}
            <span className="caret" aria-hidden="true" />
          </h1>
          <p className="lead type-wipe type-wipe--lead">{ui.heroLead}</p>
          <div className="hero__actions">
            <a className="key key--primary" href={`mailto:${profile.email}`}>
              {ui.contact}
            </a>
            <a className="key" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
              <svg className="icon" width="18" height="18" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#icon-arrow`} />
              </svg>
            </a>
          </div>
        </div>

        <Reveal as="figure" className="well">
          <figcaption className="well__caption">
            <span>role.txt</span>
            <span className="chip chip--status">{currentRole.status}</span>
          </figcaption>
          <dl className="well__cells">
            <div className="well__cell">
              <dt>{ui.wellRole}</dt>
              <dd>{currentRole.title}</dd>
            </div>
            <div className="well__cell">
              <dt>{ui.wellCompany}</dt>
              <dd>{currentRole.company}</dd>
            </div>
            <div className="well__cell">
              <dt>{ui.wellContract}</dt>
              <dd>{currentRole.type}</dd>
            </div>
            <div className="well__cell">
              <dt>{ui.wellSince}</dt>
              <dd className="num">{currentRole.since}</dd>
            </div>
          </dl>
          <ul className="stack">
            {currentRole.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
