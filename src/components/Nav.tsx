import { useCv, useUi } from '../hooks/useCv'
import { LangToggle } from './LangToggle'

export function Nav() {
  const { profile } = useCv()
  const ui = useUi()

  return (
    <header className="nav">
      <div className="container nav__row">
        <a href="#top" className="nav__mark" aria-label={`${profile.name}, ${ui.navHome}`}>
          <svg className="icon" width="24" height="24" aria-hidden="true">
            <use href={`${import.meta.env.BASE_URL}icons.svg#icon-prompt`} />
          </svg>
          <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="" className="nav__logo" width="48" height="48" />
        </a>
        <div className="nav__actions">
          <LangToggle />
          <a className="key key--primary" href={`mailto:${profile.email}`}>
            {ui.contact}
          </a>
        </div>
      </div>
    </header>
  )
}
