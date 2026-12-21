import { useState, type CSSProperties } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useReveal } from '../hooks/useReveal'
import { SectionHead } from './SectionHead'
import { SectionCurtain } from './SectionCurtain'
import { SkillsOrbit } from './SkillsOrbit'

export function Skills() {
  const { skills } = useCv()
  const ui = useUi()
  // Category whose card is hovered: its orbit ring is isolated.
  const [focused, setFocused] = useState<string | null>(null)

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
              onHighlight={setFocused}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

// Legend card for one orbit ring. The orbit itself is hidden from assistive tech, so the
// skills are also listed here for screen readers.
function SkillFolder({
  category,
  items,
  index,
  onHighlight,
}: {
  category: string
  items: string[]
  index: number
  onHighlight: (category: string | null) => void
}) {
  const { ref, inView } = useReveal<HTMLLIElement>()
  return (
    <li
      ref={ref}
      className={`reveal${inView ? ' is-in-view' : ''}`}
      style={{ '--i': index } as CSSProperties}
      onMouseEnter={() => onHighlight(category)}
      onMouseLeave={() => onHighlight(null)}
    >
      <div className="folder">
        <svg className="icon" width="36" height="36" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#icon-folder`} />
        </svg>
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
    </li>
  )
}
