import { useState, type CSSProperties, type MouseEvent } from 'react'
import { useCv } from '../hooks/useCv'
import { useUi } from '../hooks/useUi'
import { useReveal } from '../hooks/useReveal'
import { SectionHead } from './SectionHead'
import { SectionCurtain } from './SectionCurtain'
import { SkillsModal } from './SkillsModal'

export function Skills() {
  const { skills } = useCv()
  const ui = useUi()
  const categories = Object.entries(skills)
  const [open, setOpen] = useState<string | null>(null)
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null)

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
        <ul className="skills-folders">
          {categories.map(([category, items], i) => (
            <SkillFolder
              key={category}
              category={category}
              count={items.length}
              index={i}
              onOpen={(event) => openFolder(category, event)}
            />
          ))}
        </ul>
      </div>
      {open && <SkillsModal category={open} items={skills[open]} trigger={trigger} onClose={closeModal} />}
    </section>
  )
}

function SkillFolder({
  category,
  count,
  index,
  onOpen,
}: {
  category: string
  count: number
  index: number
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void
}) {
  const { ref, inView } = useReveal<HTMLLIElement>()
  return (
    <li ref={ref} className={`reveal${inView ? ' is-in-view' : ''}`} style={{ '--i': index } as CSSProperties}>
      <button type="button" className="folder" onClick={onOpen} aria-haspopup="dialog">
        <svg className="icon" width="36" height="36" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#icon-folder`} />
        </svg>
        <span className="folder__label">{category}</span>
        <span className="folder__count">[{count}]</span>
      </button>
    </li>
  )
}
