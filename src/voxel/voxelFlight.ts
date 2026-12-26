import type { Voxel } from './voxelCanvas'

// Voxels on their way from one shape to another.

const MOVE_MS = 760
const FADE_MS = 420
const HOP_MIN = 40
const HOP_MAX = 160
const TURN = Math.PI * 2

export const REST: Voxel = { x: 0, y: 0, z: 0, rx: 0, ry: 0, hop: 0, opacity: 0, tint: 0 }

// For what is drawn on a canvas: the --ease-out of tokens.css, and its counterpart for moves on screen.
const easeOut = (t: number) => (t < 1 ? 1 - 2 ** (-10 * t) : 1)
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)
const share = (elapsed: number, duration: number) => Math.min(1, Math.max(0, elapsed / duration))
export const landing = (elapsed: number, duration: number) => easeOut(share(elapsed, duration))
export const moving = (elapsed: number, duration: number) => easeInOut(share(elapsed, duration))

// A voxel on its way from one place to another; `hop` makes it arc toward the viewer.
type Flight = { from: Voxel; to: Voxel; delay: number; hop: number }

// Where voxels without a place in the new shape go: they tumble away, faded out, in a flattened ring
// around the scene, `min` to `max` grid units from its centre (doubled horizontally).
export function scattered([min, max]: readonly [min: number, max: number]): Voxel {
  const angle = Math.random() * TURN
  const distance = min + Math.random() * (max - min)
  return {
    ...REST,
    x: Math.cos(angle) * distance * 2,
    y: Math.sin(angle) * distance * 0.6,
    z: (Math.random() - 0.4) * 12,
    rx: Math.random() * TURN,
    ry: Math.random() * TURN,
  }
}

export const flight = (from: Voxel, to: Voxel, delay: number): Flight => ({
  from,
  to,
  delay,
  hop: to.opacity > 0 ? HOP_MIN + Math.random() * (HOP_MAX - HOP_MIN) : 0,
})

function sample({ from, to, delay, hop }: Flight, elapsed: number): Voxel {
  const move = moving(elapsed - delay, MOVE_MS)
  const fade = moving(elapsed - delay, FADE_MS)
  const mix = (a: number, b: number, t = move) => a + (b - a) * t
  return {
    x: mix(from.x, to.x),
    y: mix(from.y, to.y),
    z: mix(from.z, to.z),
    rx: mix(from.rx, to.rx),
    ry: mix(from.ry, to.ry),
    hop: from.hop * (1 - move) + hop * Math.sin(Math.PI * move),
    opacity: mix(from.opacity, to.opacity, fade),
    tint: mix(from.tint, to.tint, fade),
    material: to.material ?? from.material,
  }
}

// Plays the flights: `onFrame` gets the voxels at each frame, then the target of each flight once all
// have `landed`. Returns a function that stops them where they are.
export function fly(flights: Flight[], onFrame: (voxels: Voxel[], landed: boolean) => void) {
  const duration = MOVE_MS + Math.max(0, ...flights.map(({ delay }) => delay))
  let start = 0
  let frame = requestAnimationFrame(function tick(now) {
    start ||= now
    const elapsed = now - start
    if (elapsed >= duration) return onFrame(flights.map(({ to }) => to), true)
    onFrame(flights.map((each) => sample(each, elapsed)), false)
    frame = requestAnimationFrame(tick)
  })
  return () => cancelAnimationFrame(frame)
}
