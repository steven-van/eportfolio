import { useEffect, useState } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { ContactButton } from './ContactButton'
import { LangToggle } from './LangToggle'
import { Logo } from './Logo'

const SECTIONS = [
  { id: 'experience', label: 'navExperience' },
  { id: 'education', label: 'navEducation' },
  { id: 'skills', label: 'navSkills' },
  { id: 'profile', label: 'navProfile' },
] as const

// The section crossing the middle of the viewport, or null over the hero and the footer.
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => (isIntersecting ? target.id : current === target.id ? null : current))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const { id } of SECTIONS) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return active
}

export function Nav() {
  const { profile } = useCv()
  const ui = useUi()
  const active = useActiveSection()

  return (
    <header className="nav">
      <div className="container nav__row">
        <a href="#top" className="nav__mark" aria-label={`${profile.name}, ${ui.navHome}`}>
          <Logo />
        </a>
        <nav className="nav__links" aria-label={ui.navSections}>
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              {ui[label]}
            </a>
          ))}
        </nav>
        <div className="nav__actions">
          <LangToggle />
          <ContactButton />
        </div>
      </div>
    </header>
  )
}
