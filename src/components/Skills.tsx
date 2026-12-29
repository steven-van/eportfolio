import { useRef, useState, type CSSProperties } from 'react'
import type { SkillGroupId } from '../data/cv'
import { useCv } from '../hooks/useCv'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useUi } from '../hooks/useUi'
import { useReveal } from '../hooks/useReveal'
import { Icon } from './Icon'
import { SectionHead } from './SectionHead'
import { SkillsOrbit } from './SkillsOrbit'
import { SkillsModal } from './SkillsModal'

// Above 40rem the orbit lists the skills and hovering a folder isolates its skills.
// Below 40rem the orbit is hidden, so each folder opens the skills modal instead.
const ORBIT_QUERY = '(min-width: 40rem)'

export function Skills() {
  const { skills } = useCv()
  const ui = useUi()
  const skillLabels: Record<SkillGroupId, string> = {
    frontend: ui.skillFrontend,
    backend: ui.skillBackend,
    database: ui.skillDatabase,
    tools: ui.skillTools,
  }
  // Category whose card is hovered: its skills are isolated in the orbit.
  const [focused, setFocused] = useState<SkillGroupId | null>(null)
  // Category shown in the modal: it stays set while the modal fades out.
  const [shownId, setShownId] = useState<SkillGroupId>(skills[0].id)
  const shown = skills.find((group) => group.id === shownId) ?? skills[0]
  const modalRef = useRef<HTMLDialogElement>(null)
  const isMobile = !useMediaQuery(ORBIT_QUERY)

  function openFolder(id: SkillGroupId) {
    setShownId(id)
    modalRef.current?.showModal()
  }

  return (
    <section className="section" id="skills" aria-labelledby="skills-head">
      <div className="container">
        <SectionHead id="skills-head">{ui.headingSkills}</SectionHead>
        <SkillsOrbit skills={skills} focused={focused} />
        <ul className="skills-folders">
          {skills.map((group, i) => (
            <SkillFolder
              key={group.id}
              id={group.id}
              label={skillLabels[group.id]}
              items={group.items}
              index={i}
              interactive={isMobile}
              onHighlight={setFocused}
              onOpen={() => openFolder(group.id)}
            />
          ))}
        </ul>
      </div>
      <SkillsModal ref={modalRef} category={skillLabels[shown.id]} items={shown.items} />
    </section>
  )
}

// Legend card for one category of the orbit on wide screens; button opening the modal on narrow screens.
// The orbit itself is hidden from assistive tech, so the skills are also listed in the card.
function SkillFolder({
  id,
  label,
  items,
  index,
  interactive,
  onHighlight,
  onOpen,
}: {
  id: SkillGroupId
  label: string
  items: string[]
  index: number
  interactive: boolean
  onHighlight: (id: SkillGroupId | null) => void
  onOpen: () => void
}) {
  const { ref, inView } = useReveal<HTMLLIElement>()
  const icon = <Icon name="folder" />
  return (
    <li
      ref={ref}
      className={`reveal${inView ? ' is-in-view' : ''}`}
      style={{ '--i': index } as CSSProperties}
      onMouseEnter={interactive ? undefined : () => onHighlight(id)}
      onMouseLeave={interactive ? undefined : () => onHighlight(null)}
    >
      {interactive ? (
        <button type="button" className="folder" onClick={onOpen} aria-haspopup="dialog">
          {icon}
          <span className="folder__label">{label}</span>
          <span className="folder__count" aria-hidden="true">
            [{items.length}]
          </span>
        </button>
      ) : (
        <div className="folder">
          {icon}
          <h3 className="folder__label">{label}</h3>
          <span className="folder__count" aria-hidden="true">
            [{items.length}]
          </span>
          <ul className="sr-only">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}
