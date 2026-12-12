import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../motion', async (orig) => ({
  ...(await orig<typeof import('../../motion')>()),
  scrollToSection: vi.fn(),
}))

import { scrollToSection } from '../../motion'
import { LanguageProvider } from '../../context/language-context'
import { ThemeProvider } from '../../context/theme-context'
import { Navbar } from './Navbar'

function setup() {
  const user = userEvent.setup()
  render(
    <LanguageProvider>
      <ThemeProvider>
        <Navbar />
      </ThemeProvider>
    </LanguageProvider>,
  )
  return user
}

beforeEach(() => {
  vi.mocked(scrollToSection).mockClear()
  window.localStorage.clear()
})

describe('Navbar + MenuOverlay', () => {
  it('abre un dialog modal con 7 enlaces y marca body.dataset.menuOpen', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getAllByRole('link')).toHaveLength(7)
    expect(document.body.dataset.menuOpen).toBe('true')
  })

  it('Escape cierra y devuelve el foco al botón Menú', async () => {
    const user = setup()
    const menu = screen.getByRole('button', { name: /Menú/ })
    await user.click(menu)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(menu).toHaveFocus()
    expect(document.body.dataset.menuOpen).toBeUndefined()
  })

  it('atrapa el foco con Tab y Shift+Tab', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    const dialog = screen.getByRole('dialog')
    for (let i = 0; i < 30; i++) {
      await user.tab()
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    }
    for (let i = 0; i < 30; i++) {
      await user.tab({ shift: true })
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    }
  })

  it('un enlace llama a scrollToSection y cierra el menú', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Proyectos' }))
    expect(scrollToSection).toHaveBeenCalledWith('proyectos')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('cambiar idioma actualiza el botón Menú', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    await user.click(screen.getByRole('button', { name: 'Inglés' }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: /^Menu/ })).toBeInTheDocument()
  })
})
