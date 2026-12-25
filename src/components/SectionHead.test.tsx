import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SectionHead } from './SectionHead'

const VIEWPORT = 1000

// Motion allowed, on a wide screen: the setup of the other tests asks for reduced motion.
const allowMotion = () =>
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query) => Object.assign(new EventTarget(), { matches: false, media: query }) as MediaQueryList,
  )

describe('section title line', () => {
  let top = 0
  let pageHeight = 0

  const head = () => screen.getByRole('heading').parentElement!
  const line = () => Number(head().style.getPropertyValue('--line-t'))
  // Puts the title at `y`, then lets the smoothing catch up.
  const scrollTo = (y: number) => {
    top = y
    act(() => {
      window.dispatchEvent(new Event('scroll'))
      vi.advanceTimersByTime(2000)
    })
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] })
    vi.stubGlobal('innerHeight', VIEWPORT)
    top = VIEWPORT
    pageHeight = 6000
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(() => ({ top }) as DOMRect)
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockImplementation(() => pageHeight)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.stubGlobal('innerHeight', 768)
  })

  it('follows the scroll down and back up, with the cat out only on the way', () => {
    allowMotion()
    render(<SectionHead id="t">Titre</SectionHead>)
    scrollTo(1000)
    expect(line()).toBe(0)
    expect(head().classList.contains('is-drawing')).toBe(false)

    scrollTo(610)
    expect(line()).toBeCloseTo(0.5)
    expect(head().classList.contains('is-drawing')).toBe(true)
    expect(head().classList.contains('is-undrawing')).toBe(false)

    scrollTo(100)
    expect(line()).toBe(1)
    expect(head().classList.contains('is-drawing')).toBe(false)

    scrollTo(610)
    expect(head().classList.contains('is-undrawing')).toBe(true)
  })

  it('lets the cat go at the bottom of the page, even with part of a pixel left', () => {
    allowMotion()
    render(<SectionHead id="t">Titre</SectionHead>)
    scrollTo(700)
    expect(head().classList.contains('is-drawing')).toBe(true)

    pageHeight = VIEWPORT + window.scrollY + 0.4
    scrollTo(600)
    expect(line()).toBe(1)
    expect(head().classList.contains('is-drawing')).toBe(false)
  })

  it('stays whole and without a cat under reduced motion', () => {
    render(<SectionHead id="t">Titre</SectionHead>)
    scrollTo(610)
    expect(head().style.getPropertyValue('--line-t')).toBe('')
    expect(head().querySelector('.cat')).toBeNull()
  })
})
