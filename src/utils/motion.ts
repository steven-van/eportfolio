export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches

export const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

// The value of an easing token of tokens.css, for the Web Animations API.
export const easingToken = (name: '--ease-out' | '--ease-in-out') =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim()

// A timer made of an animation without a target: the browser starts it with the CSS animations of
// the same frame, so it stays in step with them even when the first paint is slow.
export function startAnimationTimer(timing: KeyframeEffectOptions) {
  const timer = new Animation(new KeyframeEffect(null, null, timing))
  timer.play()
  return timer
}
