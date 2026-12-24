import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { SkillGroup, SkillGroupId } from '../data/cv'

// One ring per category, assigned in order: radius as a share of the largest orbit,
// tilt out of the orbital plane, and the duration of one revolution.
const ORBITS = [
  { scale: 1, tilt: 0, seconds: 70 },
  { scale: 0.4, tilt: -12, seconds: 46 },
  { scale: 0.7, tilt: 9, seconds: 58 },
]

// Wireframe globe at the core: meridians every 30deg, parallels at these latitudes.
const MERIDIANS = [0, 30, 60, 90, 120, 150]
const PARALLELS = [-60, -30, 0, 30, 60]

// Decorative: each category is a ring of skills orbiting a globe. It is hidden from assistive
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
          {skills.map(({ id, items }, i) => {
            const orbit = ORBITS[i % ORBITS.length]
            return (
              <div
                key={id}
                className={`skills-orbit__ring${focused === id ? ' is-focus' : ''}`}
                style={
                  { '--scale': orbit.scale, '--tilt': `${orbit.tilt}deg`, '--dur': `${orbit.seconds}s` } as CSSProperties
                }
              >
                <span className="skills-orbit__path" />
                <div className="skills-orbit__spin">
                  {items.map((item, k) => (
                    <div
                      key={item}
                      className="skills-orbit__slot"
                      style={{ '--a': `${(360 / items.length) * k}deg` } as CSSProperties}
                    >
                      <div className="skills-orbit__chip">
                        <span className="skills-orbit__label">{item}</span>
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
