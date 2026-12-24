import { useCv } from '../hooks/useCv'
import { Icon } from './Icon'

export function Footer() {
  const { profile } = useCv()
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div className="footer__mark">{profile.name}</div>
        <ul className="footer__contacts">
          <li>
            <a href={`mailto:${profile.email}`}>
              <Icon name="mail" />
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" />
              GitHub
            </a>
          </li>
        </ul>
        <p className="footer__legal">&copy; 2026</p>
      </div>
    </footer>
  )
}
