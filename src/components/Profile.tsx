import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { SectionHead } from './SectionHead'

export function Profile() {
  const { certifications, engagement, languages, interests } = useCv()
  const ui = useUi()
  return (
    <section className="section" id="profile" aria-labelledby="profile-head">
      <div className="container">
        <SectionHead id="profile-head">
          {ui.headingProfile}
        </SectionHead>
        <div className="profile-grid">
          <div className="profile-card">
            <h3>{ui.profileLanguages}</h3>
            <dl className="fact-list">
              {languages.map((lang) => (
                <div className="fact-list__row" key={lang.label}>
                  <dt>{lang.label}</dt>
                  <dd>{lang.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="profile-card">
            <h3>{ui.profileCertifications}</h3>
            <ul className="fact-list fact-list--plain">
              {certifications.map((cert) => (
                <li key={cert} className="num">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
          <div className="profile-card">
            <h3>{ui.profileEngagement}</h3>
            <p>{engagement}</p>
          </div>
          <div className="profile-card">
            <h3>{ui.profileInterests}</h3>
            <ul className="stack">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
