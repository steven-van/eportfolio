import { useCv } from '../hooks/useCv'

export function Footer() {
  const { profile } = useCv()
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div className="footer__mark">{profile.name}</div>
        <ul className="footer__contacts">
          <li>
            <a href={`mailto:${profile.email}`}>
              <svg className="icon" width="24" height="24" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#icon-mail`} />
              </svg>
              {profile.email}
            </a>
          </li>
          <li>
            <a href={`tel:${profile.phoneHref}`}>
              <svg className="icon" width="24" height="24" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#icon-phone`} />
              </svg>
              <span className="num">{profile.phone}</span>
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <svg className="icon" width="24" height="24" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#icon-linkedin`} />
              </svg>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <svg className="icon" width="24" height="24" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#icon-github`} />
              </svg>
              GitHub
            </a>
          </li>
        </ul>
        <p className="footer__legal">&copy; 2026</p>
      </div>
    </footer>
  )
}
