import { useEffect, useRef } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../utils/motion'

const CHARS = '01'
const FONT_SIZE = 16
const BASE_RADIUS = 90
const TRAIL_MAX_AGE = 450
const TRAIL_MAX_POINTS = 40

// The rain follows the pointer from `start` ms after mount, once the hero's entrance is over.
export function MatrixRain({ start }: { start: number }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const hero = container?.parentElement
    if (!container || !hero) return
    if (!hasFinePointer() || prefersReducedMotion()) return

    const canvas = document.createElement('canvas')
    container.appendChild(canvas)
    const ctx = canvas.getContext('2d')!
    const buffer = document.createElement('canvas')
    const bufferCtx = buffer.getContext('2d')!
    const mask = document.createElement('canvas')
    const maskCtx = mask.getContext('2d')!

    const { color, fontFamily } = getComputedStyle(container)

    const paintBuffer = () => {
      buffer.width = canvas.width
      buffer.height = canvas.height
      bufferCtx.font = `${FONT_SIZE}px ${fontFamily}`
      bufferCtx.fillStyle = color
      const cols = Math.ceil(buffer.width / FONT_SIZE)
      const rows = Math.ceil(buffer.height / FONT_SIZE)
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const char = CHARS[Math.floor(Math.random() * CHARS.length)]
          bufferCtx.fillText(char, col * FONT_SIZE, row * FONT_SIZE + FONT_SIZE)
        }
      }
    }

    const resize = () => {
      canvas.width = container.clientWidth
      canvas.height = container.clientHeight
      mask.width = canvas.width
      mask.height = canvas.height
      paintBuffer()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(container)

    let trail: { x: number; y: number; t: number }[] = []
    let rafId = 0

    const renderFrame = (now: number) => {
      trail = trail.filter((p) => now - p.t < TRAIL_MAX_AGE)
      if (trail.length === 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        rafId = 0
        return
      }

      maskCtx.clearRect(0, 0, mask.width, mask.height)
      maskCtx.globalCompositeOperation = 'lighter'
      for (const p of trail) {
        const ageRatio = (now - p.t) / TRAIL_MAX_AGE
        const alpha = Math.pow(1 - ageRatio, 3)
        const radius = BASE_RADIUS * (0.5 + 0.5 * alpha)
        const gradient = maskCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
        gradient.addColorStop(0, `rgba(0, 0, 0, ${alpha})`)
        gradient.addColorStop(0.6, `rgba(0, 0, 0, ${alpha})`)
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
        maskCtx.fillStyle = gradient
        maskCtx.fillRect(p.x - radius, p.y - radius, radius * 2, radius * 2)
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(buffer, 0, 0)
      ctx.save()
      ctx.globalCompositeOperation = 'destination-in'
      ctx.drawImage(mask, 0, 0)
      ctx.restore()

      rafId = requestAnimationFrame(renderFrame)
    }

    const pushPoint = (x: number, y: number) => {
      trail.push({ x, y, t: performance.now() })
      if (trail.length > TRAIL_MAX_POINTS) trail.shift()
      if (!rafId) rafId = requestAnimationFrame(renderFrame)
    }

    const onMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      pushPoint(event.clientX - rect.left, event.clientY - rect.top)
    }
    const onLeave = () => {
      trail = []
      cancelAnimationFrame(rafId)
      rafId = 0
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }

    const timer = window.setTimeout(() => {
      hero.addEventListener('mouseenter', onMove)
      hero.addEventListener('mousemove', onMove)
      hero.addEventListener('mouseleave', onLeave)
    }, start)

    return () => {
      window.clearTimeout(timer)
      hero.removeEventListener('mouseenter', onMove)
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
      observer.disconnect()
      container.removeChild(canvas)
    }
  }, [start])

  return <div ref={containerRef} className="hero__scene" aria-hidden="true" />
}
