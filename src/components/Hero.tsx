import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { ENTRANCE_MS, HeroLaptop } from './HeroLaptop'
import { MatrixRain } from './MatrixRain'
import { TypedText } from './TypedText'

// Entrance, in ms. Nothing else moves until the laptop has finished its own entrance: then the
// name types out, followed by the lead, while the links rise one after the other.
const NAME_AT = ENTRANCE_MS
const NAME_STEP = 40
const LEAD_STEP = 10
const PAUSE = 100
const LINK_STAGGER = 80

export function Hero() {
  const { profile } = useCv()
  const ui = useUi()
  const links = [
    { icon: 'icon-mail', label: ui.heroMail, href: `mailto:${profile.email}`, external: false },
    { icon: 'icon-github', label: 'GitHub', href: profile.github, external: true },
    { icon: 'icon-linkedin', label: 'LinkedIn', href: profile.linkedin, external: true },
  ]
  const leadAt = NAME_AT + [...ui.heroHeadline].length * NAME_STEP + PAUSE

  return (
    <section className="hero" id="top">
      <MatrixRain start={ENTRANCE_MS} />
      <div className="container hero__grid">
        <div className="hero-laptop">
          <HeroLaptop />
        </div>

        <div className="hero__head">
          <h1 translate="no">
            <TypedText text={ui.heroHeadline} start={NAME_AT} step={NAME_STEP} />
          </h1>
          <p className="lead">
            <TypedText text={ui.heroLead} start={leadAt} step={LEAD_STEP} />
          </p>
        </div>

        <ul className="hero__actions">
          {links.map(({ icon, label, href, external }, i) => (
            <li key={icon} style={{ animationDelay: `${NAME_AT + i * LINK_STAGGER}ms` }}>
              <a
                className="hero__link"
                href={href}
                aria-label={label}
                title={label}
                {...(external && { target: '_blank', rel: 'noreferrer' })}
              >
                <svg className="icon" width="24" height="24" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
