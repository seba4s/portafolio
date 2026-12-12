import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../motion', async (orig) => ({
  ...(await orig<typeof import('../../motion')>()),
  scrollToSection: vi.fn(),
}))

import { scrollToSection } from '../../motion'
import { LanguageProvider } from '../../context/language-context'
import { ThemeProvider } from '../../context/theme-context'
import { SmoothScrollContext } from '../../motion/smooth-scroll-context'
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

  it('al elegir una sección el foco pasa a esa sección (no vuelve a «Menú»)', async () => {
    const section = document.createElement('section')
    section.id = 'proyectos'
    section.tabIndex = -1
    document.body.appendChild(section)
    try {
      const user = setup()
      await user.click(screen.getByRole('button', { name: /Menú/ }))
      await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Proyectos' }))
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(section).toHaveFocus()
    } finally {
      section.remove()
    }
  })

  it('si la sección no existe, el foco vuelve a «Menú»', async () => {
    const user = setup()
    const menu = screen.getByRole('button', { name: /Menú/ })
    await user.click(menu)
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Proyectos' }))
    expect(menu).toHaveFocus()
  })

  it('cambiar idioma actualiza el botón Menú', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    await user.click(screen.getByRole('button', { name: /^English/ }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: /^Menu/ })).toBeInTheDocument()
  })

  it('con Lenis activo: lo reanuda antes de desplazar y se detiene mientras está abierto', async () => {
    const calls: string[] = []
    const lenis = {
      stop: vi.fn(() => calls.push('stop')),
      start: vi.fn(() => calls.push('start')),
    }
    vi.mocked(scrollToSection).mockImplementation(() => void calls.push('scroll'))
    const user = userEvent.setup()
    render(
      <SmoothScrollContext.Provider value={{ lenis: lenis as never }}>
        <LanguageProvider>
          <ThemeProvider>
            <Navbar />
          </ThemeProvider>
        </LanguageProvider>
      </SmoothScrollContext.Provider>,
    )
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    expect(lenis.stop).toHaveBeenCalled()
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Proyectos' }))
    expect(calls.indexOf('start')).toBeLessThan(calls.indexOf('scroll'))
    vi.mocked(scrollToSection).mockReset()
  })

  it('el botón de tema muestra el estado traducido y su nombre incluye el texto visible', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    expect(screen.getByRole('button', { name: /Tema: (Oscuro|Claro)/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^English/ }))
    expect(screen.getByRole('button', { name: /Theme: (Dark|Light)/ })).toBeInTheDocument()
  })

  it('los botones de idioma usan endónimos con su lang e incluyen el código visible, en cualquier idioma', async () => {
    const expected = [
      ['es', 'Español (ES)'],
      ['en', 'English (EN)'],
      ['pt', 'Português (PT)'],
      ['fr', 'Français (FR)'],
    ] as const
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    for (const ui of ['es', 'fr']) {
      if (ui === 'fr') await user.click(screen.getByRole('button', { name: 'Français (FR)' }))
      const group = screen.getByRole('group', { name: ui === 'es' ? 'Idioma' : 'Langue' })
      const buttons = within(group).getAllByRole('button')
      expect(buttons.map((b) => [b.getAttribute('lang'), b.getAttribute('aria-label')])).toEqual(expected)
      buttons.forEach((b) => expect(b.textContent?.toUpperCase()).toBe(b.getAttribute('lang')!.toUpperCase()))
    }
  })

  it('el enlace «SL» a inicio incluye su texto visible en el nombre accesible', async () => {
    const user = setup()
    const home = screen.getByRole('link', { name: 'SL — Inicio' })
    expect(home).toHaveTextContent(/^SL/)
    await user.click(screen.getByRole('button', { name: /Menú/ }))
    await user.click(screen.getByRole('button', { name: /^English/ }))
    await user.keyboard('{Escape}')
    expect(screen.getByRole('link', { name: 'SL — Home' })).toBeInTheDocument()
  })

  it('se oculta al bajar y reaparece cuando el foco entra en el header', async () => {
    // jsdom no implementa document.scrollingElement, del que motion/useScroll lee el scroll de la página.
    Object.defineProperty(document, 'scrollingElement', { value: document.documentElement, configurable: true })
    setup()
    const header = screen.getByRole('banner')
    const scrollTo = (y: number) =>
      act(() => {
        // motion lee la posición de scroll de documentElement.scrollTop
        Object.defineProperty(document.documentElement, 'scrollTop', { value: y, configurable: true })
        fireEvent.scroll(window)
      })
    try {
      scrollTo(400)
      await waitFor(() => expect(header).toHaveAttribute('data-concealed', 'true'))
      act(() => screen.getByRole('link', { name: /^SL/ }).focus())
      expect(header).not.toHaveAttribute('data-concealed')
      act(() => (document.activeElement as HTMLElement).blur())
      expect(header).toHaveAttribute('data-concealed', 'true')
    } finally {
      delete (document.documentElement as { scrollTop?: number }).scrollTop
      delete (document as { scrollingElement?: Element }).scrollingElement
    }
  })
})
