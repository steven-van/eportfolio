import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { Reveal } from './Reveal'
import { SectionHead } from './SectionHead'
import { SectionCurtain } from './SectionCurtain'

export function Profile() {
  const { certifications, engagement, languages, sports } = useCv()
  const ui = useUi()
  return (
    <section className="section" aria-labelledby="profile-head">
      <SectionCurtain />
      <div className="container">
        <SectionHead id="profile-head" icon="icon-user">
          {ui.headingProfile}
        </SectionHead>
        <div className="profile-grid">
          <Reveal as="div" className="profile-card" index={0}>
            <h3>{ui.profileLanguages}</h3>
            <dl className="fact-list">
              {languages.map((lang) => (
                <div className="fact-list__row" key={lang.label}>
                  <dt>{lang.label}</dt>
                  <dd>{lang.detail}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal as="div" className="profile-card" index={1}>
            <h3>{ui.profileCertifications}</h3>
            <ul className="fact-list fact-list--plain">
              {certifications.map((cert) => (
                <li key={cert} className="num">
                  {cert}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="div" className="profile-card" index={2}>
            <h3>{ui.profileEngagement}</h3>
            <p>{engagement}</p>
          </Reveal>
          <Reveal as="div" className="profile-card" index={3}>
            <h3>{ui.profileSports}</h3>
            <ul className="stack">
              {sports.map((sport) => (
                <li key={sport}>{sport}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
