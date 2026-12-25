import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { ContactButton } from './ContactButton'
import { LangToggle } from './LangToggle'
import { Logo } from './Logo'

export function Nav() {
  const { profile } = useCv()
  const ui = useUi()

  return (
    <header className="nav">
      <div className="container nav__row">
        <a href="#top" className="nav__mark" aria-label={`${profile.name}, ${ui.navHome}`}>
          <Logo />
        </a>
        <div className="nav__actions">
          <LangToggle />
          <ContactButton />
        </div>
      </div>
    </header>
  )
}
