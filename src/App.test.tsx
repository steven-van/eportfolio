import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

const headings = () => screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)

describe('language', () => {
  it('starts in French', () => {
    render(<App />)
    expect(headings()).toContain('Expériences professionnelles')
    expect(document.documentElement.lang).toBe('fr')
  })

  it('switches the page, its title and its lang attribute, and remembers the choice', () => {
    const { unmount } = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(headings()).toContain('Professional experience')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toContain('Fullstack Developer')
    expect(screen.getByRole('button', { name: 'EN' }).getAttribute('aria-pressed')).toBe('true')

    unmount()
    render(<App />)
    expect(headings()).toContain('Professional experience')
  })

  it('ignores an unknown stored language', () => {
    localStorage.setItem('lang', 'xx')
    render(<App />)
    expect(document.documentElement.lang).toBe('fr')
  })

  it('still works when the browser blocks the storage', () => {
    const blocked = () => {
      throw new DOMException('blocked', 'SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(headings()).toContain('Professional experience')
  })
})
