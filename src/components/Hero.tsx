import { useEffect, useState } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { CURSOR_AT, ENTRANCE_MS, HeroLaptop } from './HeroLaptop'
import { MatrixRain } from './MatrixRain'
import { LINES_MS, RevealedLines } from './RevealedLines'
import { TypedText } from './TypedText'

// Entrance, in ms, each part handing over to the next: the laptop opens and boots, the name types
// out as the "_" of its prompt lights up, the lead comes in line by line, and the links close it.
const NAME_AT = CURSOR_AT
const NAME_STEP = 40
const PAUSE = 60
// the links start while the last line of the lead is landing
const LINKS_OVERLAP = 100
const LINK_STAGGER = 60

// True once the page is scrolled: a visitor on their way down does not wait for the entrance.
function useScrolled() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0)

  useEffect(() => {
    if (scrolled) return
    const onScroll = () => {
      if (window.scrollY > 0) setScrolled(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrolled])

  return scrolled
}

export function Hero() {
  const { profile } = useCv()
  const ui = useUi()
  const skip = useScrolled()
  const links = [
    { icon: 'icon-mail', label: ui.heroMail, href: `mailto:${profile.email}`, external: false },
    { icon: 'icon-github', label: 'GitHub', href: profile.github, external: true },
    { icon: 'icon-linkedin', label: 'LinkedIn', href: profile.linkedin, external: true },
  ]
  const leadAt = NAME_AT + [...ui.heroHeadline].length * NAME_STEP + PAUSE
  const linksAt = leadAt + LINES_MS - LINKS_OVERLAP

  return (
    <section className="hero" id="top">
      <MatrixRain start={ENTRANCE_MS} />
      <div className="container hero__grid">
        <div className="hero-laptop">
          <HeroLaptop skip={skip} />
        </div>

        <div className="hero__head">
          <h1 translate="no">
            <TypedText text={ui.heroHeadline} start={NAME_AT} step={NAME_STEP} skip={skip} />
          </h1>
          <p className="lead">
            <RevealedLines text={ui.heroLead} start={leadAt} skip={skip} />
          </p>
        </div>

        <ul className="hero__actions">
          {links.map(({ icon, label, href, external }, i) => (
            <li key={icon} style={skip ? { animation: 'none' } : { animationDelay: `${linksAt + i * LINK_STAGGER}ms` }}>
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
