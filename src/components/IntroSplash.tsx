import { useState, type AnimationEvent } from 'react'

function shouldShowIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function IntroSplash() {
  const [show, setShow] = useState(shouldShowIntro)

  if (!show) return null

  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.animationName === 'intro-overlay-out') setShow(false)
  }

  return (
    <div className="intro-splash" aria-hidden="true" onAnimationEnd={onAnimationEnd}>
      <svg className="intro-splash__laptop" viewBox="0 0 300 220">
        <g className="intro-splash__chrome">
          <path className="intro-splash__base" d="M30 190 L270 190 L250 204 L50 204 Z" />
          <rect className="intro-splash__bezel" x="40" y="10" width="220" height="150" />
        </g>
        <g className="intro-splash__portal">
          <rect className="intro-splash__screen" x="56" y="26" width="188" height="118" />
          <text className="intro-splash__prompt" x="112" y="85" dominantBaseline="central">
            &gt;_
          </text>
          <image className="intro-splash__logo" href={`${import.meta.env.BASE_URL}logo.webp`} x="148" y="67" width="36" height="36" />
        </g>
      </svg>
    </div>
  )
}
