const KEYBOARD_COLS = 10
const KEYBOARD_ROWS = 3

// Decorative: a neon-blue laptop modeled as two hinged 3D boxes (base + screen).
export function HeroLaptopSpin() {
  return (
    <div className="hero-laptop__rig" aria-hidden="true">
      <div className="hero-laptop__stage">
        <div className="hero-laptop__base">
          <div className="hero-laptop__face hero-laptop__face--base-front">
            <span className="hero-laptop__led" />
          </div>
          <div className="hero-laptop__face hero-laptop__face--base-back" />
          <div className="hero-laptop__face hero-laptop__face--base-right" />
          <div className="hero-laptop__face hero-laptop__face--base-left" />
          <div className="hero-laptop__face hero-laptop__face--base-top">
            <div className="hero-laptop__keyboard">
              {Array.from({ length: KEYBOARD_COLS * KEYBOARD_ROWS }).map((_, i) => (
                <span key={i} className="hero-laptop__key" />
              ))}
            </div>
            <span className="hero-laptop__trackpad" />
          </div>
        </div>
        <div className="hero-laptop__screen-pivot">
          <span className="hero-laptop__hinge" />
          <div className="hero-laptop__screen">
            <div className="hero-laptop__face hero-laptop__face--screen-front" />
            <div className="hero-laptop__face hero-laptop__face--screen-back" />
            <div className="hero-laptop__face hero-laptop__face--screen-right" />
            <div className="hero-laptop__face hero-laptop__face--screen-left" />
          </div>
        </div>
      </div>
    </div>
  )
}
