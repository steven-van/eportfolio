import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { SkillGroup, SkillGroupId } from '../data/cv'

// The categories of each ring, its radius as a share of the largest orbit, and the duration of one
// revolution. The rings share one plane, spaced so their labels do not collide: a ring per category
// would bring them too close, so Backend and Database share one.
const ORBITS: { groups: SkillGroupId[]; scale: number; seconds: number }[] = [
  { groups: ['backend', 'database'], scale: 1, seconds: 70 },
  { groups: ['frontend'], scale: 0.72, seconds: 58 },
  { groups: ['tools'], scale: 0.42, seconds: 46 },
]

// Wireframe globe at the core: meridians every 30deg, parallels at these latitudes.
const MERIDIANS = [0, 30, 60, 90, 120, 150]
const PARALLELS = [-60, -30, 0, 30, 60]

// Decorative: the skills orbit a globe, one ring for one or two categories. It is hidden from assistive
// tech; the legend cards below list the same skills. The motion stops while off screen.
export function SkillsOrbit({
  skills,
  focused,
}: {
  skills: SkillGroup[]
  focused: SkillGroupId | null
}) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="skills-orbit">
      <div ref={sceneRef} className={`skills-orbit__scene${onScreen ? '' : ' is-paused'}`} aria-hidden="true">
        <div className={`skills-orbit__rig${focused ? ' has-focus' : ''}`}>
          <span className="skills-orbit__core">
            <span className="skills-orbit__shade" />
            <span className="skills-orbit__globe">
              {MERIDIANS.map((angle) => (
                <span
                  key={`m${angle}`}
                  className="skills-orbit__meridian"
                  style={{ '--angle': `${angle}deg` } as CSSProperties}
                />
              ))}
              {PARALLELS.map((lat) => (
                <span
                  key={`p${lat}`}
                  className="skills-orbit__parallel"
                  style={{ '--lat': `${lat}deg` } as CSSProperties}
                />
              ))}
            </span>
          </span>
          {ORBITS.map(({ groups, scale, seconds }) => {
            const items = skills
              .filter(({ id }) => groups.includes(id))
              .flatMap(({ id, items }) => items.map((item) => ({ id, item })))
            const hasFocus = focused !== null && groups.includes(focused)
            return (
              <div
                key={groups[0]}
                className="skills-orbit__ring"
                style={{ '--scale': scale, '--dur': `${seconds}s` } as CSSProperties}
              >
                <span className={`skills-orbit__path${hasFocus ? ' is-focus' : ''}`} />
                <div className="skills-orbit__spin">
                  {items.map(({ id, item }, k) => (
                    <div
                      key={item}
                      className="skills-orbit__slot"
                      style={{ '--a': `${(360 / items.length) * k}deg` } as CSSProperties}
                    >
                      <div className="skills-orbit__chip">
                        <span className={`skills-orbit__label${focused === id ? ' is-focus' : ''}`}>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
