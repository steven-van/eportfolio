import { useEffect, type RefObject } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../utils/motion'

// Lean toward the pointer, in degrees at the edge of the viewport, and the share of the gap
// closed per 60 Hz frame (scaled to the real frame time, so 120 Hz screens ease the same).
const LEAN_X_DEG = 5
const LEAN_Y_DEG = 12
const LEAN_EASE = 0.08
const FRAME_MS = 1000 / 60
const clamp = (v: number) => Math.min(1, Math.max(-1, v))

// The laptop leans toward the pointer, on devices with a fine pointer and motion allowed.
// The target is the pointer's offset from the laptop's centre, a viewport half being 1; it
// returns to 0 when the pointer leaves the window or the laptop is off screen.
export function useLean(sceneRef: RefObject<HTMLElement | null>, stageRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scene = sceneRef.current
    const stage = stageRef.current
    if (!scene || !stage) return
    if (!hasFinePointer() || prefersReducedMotion()) return

    const pointer = { x: 0, y: 0, inside: false }
    const target = { x: 0, y: 0 }
    const lean = { x: 0, y: 0 }
    let frame = 0
    let last = 0
    let stale = false
    // The laptop's box is read once per frame, before the frame's write, never per pointer event.
    const aimAtPointer = () => {
      const rect = scene.getBoundingClientRect()
      const onScreen = pointer.inside && rect.bottom > 0 && rect.top < window.innerHeight
      target.x = onScreen ? clamp((pointer.x - rect.left - rect.width / 2) / (window.innerWidth / 2)) : 0
      target.y = onScreen ? clamp((pointer.y - rect.top - rect.height / 2) / (window.innerHeight / 2)) : 0
    }
    const tick = (now: number) => {
      if (stale) {
        stale = false
        aimAtPointer()
      }
      const k = 1 - (1 - LEAN_EASE) ** (Math.max(0, now - last) / FRAME_MS)
      last = now
      lean.x += (target.x - lean.x) * k
      lean.y += (target.y - lean.y) * k
      stage.style.transform = `rotateX(${(lean.y * LEAN_X_DEG).toFixed(2)}deg) rotateY(${(lean.x * LEAN_Y_DEG).toFixed(2)}deg)`
      const moving = Math.abs(target.x - lean.x) + Math.abs(target.y - lean.y) > 0.001
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      stale = true
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.inside = true
      wake()
    }
    const onOut = (event: PointerEvent) => {
      if (event.relatedTarget) return
      pointer.inside = false
      wake()
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerout', onOut)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onOut)
      cancelAnimationFrame(frame)
    }
  }, [sceneRef, stageRef])
}
