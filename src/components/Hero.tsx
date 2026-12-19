import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { Reveal } from './Reveal'
import { MatrixRain } from './MatrixRain'
import { HeroLaptopSpin } from './HeroLaptopSpin'

export function Hero() {
  const { profile } = useCv()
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

        <Reveal as="figure" className="hero-laptop">
          <HeroLaptopSpin />
        </Reveal>
      </div>
    </section>
  )
}
