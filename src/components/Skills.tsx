import { useState, type CSSProperties, type MouseEvent } from 'react'
import { useCv } from '../hooks/useCv'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { useUi } from '../hooks/useUi'
import { useReveal } from '../hooks/useReveal'
import { SectionHead } from './SectionHead'
import { SectionCurtain } from './SectionCurtain'
import { SkillsOrbit } from './SkillsOrbit'
import { SkillsModal } from './SkillsModal'

// Above 40rem the orbit lists the skills and hovering a folder isolates its ring.
// Below 40rem the orbit is hidden, so each folder opens the skills modal instead.
const ORBIT_QUERY = '(min-width: 40rem)'

export function Skills() {
  const { skills } = useCv()
  const ui = useUi()
  // Category whose card is hovered: its orbit ring is isolated.
  const [focused, setFocused] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null)
  const isMobile = !useMediaQuery(ORBIT_QUERY)

  function openFolder(category: string, event: MouseEvent<HTMLButtonElement>) {
    setTrigger(event.currentTarget)
    setOpen(category)
  }

  function closeModal() {
    setOpen(null)
    trigger?.focus()
  }

  return (
    <section className="section section--band" aria-labelledby="skills-head">
      <SectionCurtain />
      <div className="container">
        <SectionHead id="skills-head" icon="icon-stack">
          {ui.headingSkills}
        </SectionHead>
        <SkillsOrbit skills={skills} focused={focused} />
        <ul className="skills-folders">
          {Object.entries(skills).map(([category, items], i) => (
            <SkillFolder
              key={category}
              category={category}
              items={items}
              index={i}
              interactive={isMobile}
              onHighlight={setFocused}
              onOpen={(event) => openFolder(category, event)}
            />
          ))}
        </ul>
      </div>
      {open && <SkillsModal category={open} items={skills[open]} trigger={trigger} onClose={closeModal} />}
    </section>
  )
}

// Legend card for one orbit ring on wide screens; button opening the modal on narrow screens.
// The orbit itself is hidden from assistive tech, so the skills are also listed in the card.
function SkillFolder({
  category,
  items,
  index,
  interactive,
  onHighlight,
  onOpen,
}: {
  category: string
  items: string[]
  index: number
  interactive: boolean
  onHighlight: (category: string | null) => void
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void
}) {
  const { ref, inView } = useReveal<HTMLLIElement>()
  const icon = (
    <svg className="icon" width="36" height="36" aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}icons.svg#icon-folder`} />
    </svg>
  )
  return (
    <li
      ref={ref}
      className={`reveal${inView ? ' is-in-view' : ''}`}
      style={{ '--i': index } as CSSProperties}
      onMouseEnter={interactive ? undefined : () => onHighlight(category)}
      onMouseLeave={interactive ? undefined : () => onHighlight(null)}
    >
      {interactive ? (
        <button type="button" className="folder" onClick={onOpen} aria-haspopup="dialog">
          {icon}
          <span className="folder__label">{category}</span>
          <span className="folder__count" aria-hidden="true">
            [{items.length}]
          </span>
        </button>
      ) : (
        <div className="folder">
          {icon}
          <h3 className="folder__label">{category}</h3>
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
