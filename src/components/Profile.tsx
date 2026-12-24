import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { Reveal } from './Reveal'
import { SectionHead } from './SectionHead'
import { SectionCurtain } from './SectionCurtain'

export function Profile() {
  const { certifications, engagement, languages, interests } = useCv()
  const ui = useUi()
  return (
    <section className="section" id="profile" aria-labelledby="profile-head">
      <SectionCurtain />
      <div className="container">
        <SectionHead id="profile-head">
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
            <h3>{ui.profileInterests}</h3>
            <ul className="stack">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
