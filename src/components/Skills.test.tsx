import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { LanguageProvider } from '../i18n/LanguageProvider'
import { Skills } from './Skills'

const openFolder = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }))

function press(from: Element, to: Element, target: Element) {
  fireEvent.pointerDown(from)
  fireEvent.pointerUp(to)
  fireEvent.click(target)
}

describe('skills modal', () => {
  beforeEach(() => {
    render(
      <LanguageProvider>
        <Skills />
      </LanguageProvider>,
    )
  })

  it('is closed until a folder is opened', () => {
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('shows the skills of the opened folder, under its name', () => {
    openFolder(/Langages/)
    const dialog = screen.getByRole('dialog', { name: 'Langages' })
    expect(within(dialog).getByText('TypeScript')).toBeTruthy()
    expect(within(dialog).queryByText('Docker')).toBeNull()
  })

  it('closes with its button, then opens on another folder', () => {
    openFolder(/Langages/)
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    openFolder(/Outils/)
    expect(within(screen.getByRole('dialog', { name: /Outils/ })).getByText('Docker')).toBeTruthy()
  })

  it('closes when pressed outside its card', () => {
    openFolder(/Langages/)
    const dialog = screen.getByRole('dialog')
    press(dialog, dialog, dialog)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('stays open when a press starts in its card and ends outside', () => {
    openFolder(/Langages/)
    const dialog = screen.getByRole('dialog')
    press(within(dialog).getByText('TypeScript'), dialog, dialog)
    expect(screen.queryByRole('dialog')).not.toBeNull()
  })
})
