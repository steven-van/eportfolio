import { describe, expect, it } from 'vitest'
import { lineProgress } from './lineProgress'

const FAR = 5000

describe('lineProgress', () => {
  it('is empty while the title is still at the bottom of the viewport', () => {
    expect(lineProgress(1000, 1000, FAR)).toBe(0)
    expect(lineProgress(920, 1000, FAR)).toBe(0)
  })

  it('grows as the title climbs, and is whole before a pinned title stops', () => {
    expect(lineProgress(610, 1000, FAR)).toBeCloseTo(0.5)
    expect(lineProgress(300, 1000, FAR)).toBe(1)
    expect(lineProgress(-200, 1000, FAR)).toBe(1)
  })

  it('ends with the page when the last title stops halfway up', () => {
    expect(lineProgress(700, 1000, 100)).toBeLessThan(1)
    expect(lineProgress(600, 1000, 0)).toBe(1)
  })

  it('is whole at the bottom even when part of a pixel remains', () => {
    expect(lineProgress(600, 1000, 0.4)).toBe(1)
  })

  it('is whole when the title cannot climb at all', () => {
    expect(lineProgress(950, 1000, 0)).toBe(1)
  })
})
