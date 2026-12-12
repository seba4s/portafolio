import { render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from '../test/setup'
import OnePage, { SectionFadeIn } from './OnePage'
import { LanguageProvider } from './context/language-context'
import { ThemeProvider } from './context/theme-context'
import { SECTION_IDS } from './data/sections'

const RM = '(prefers-reduced-motion: reduce)'

function renderPage() {
  return render(
    <ThemeProvider>
      <LanguageProvider>
        <OnePage />
      </LanguageProvider>
    </ThemeProvider>,
  )
}

describe('SectionFadeIn', () => {
  it('entra con opacidad y translateY(24px)', () => {
    mockMatchMedia({ [RM]: false })
    const { container } = render(<SectionFadeIn id="x">hola</SectionFadeIn>)
    const fade = container.querySelector('[data-section-fade]') as HTMLElement
    expect(fade.style.opacity).toBe('0')
    expect(fade.style.transform).toContain('translateY(24px)')
  })

  it('con movimiento reducido entra solo con opacidad (sin desplazamiento)', () => {
    mockMatchMedia({ [RM]: true })
    const { container } = render(<SectionFadeIn id="x">hola</SectionFadeIn>)
    const fade = container.querySelector('[data-section-fade]') as HTMLElement
    expect(fade.style.opacity).toBe('0')
    expect(fade.style.transform).not.toContain('translateY')
  })
})

describe('OnePage', () => {
  let scrollTo: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    mockMatchMedia()
    scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  })

  afterEach(() => {
    scrollTo.mockRestore()
    window.history.replaceState(null, '', '/')
  })

  it('monta las secciones con los ids de SECTION_IDS en el orden del spec', () => {
    const { container } = renderPage()
    const ids = Array.from(container.querySelectorAll('main > section')).map((s) => s.id)
    expect(ids).toEqual([...SECTION_IDS])
  })

  it('cada sección puede recibir el foco por programa (tabIndex -1) para la navegación del menú', () => {
    const { container } = renderPage()
    container.querySelectorAll('main > section').forEach((s) => expect(s).toHaveAttribute('tabindex', '-1'))
  })

  it('en una carga normal vuelve arriba y limpia el hash', () => {
    window.history.replaceState(null, '', '/#skills')
    renderPage()
    expect(scrollTo).toHaveBeenCalledWith(0, 0)
    expect(window.location.hash).toBe('')
  })

  it('con ?proyecto= no fuerza el scroll arriba y conserva la query', () => {
    window.history.replaceState(null, '', '/?proyecto=clinican')
    renderPage()
    expect(scrollTo).not.toHaveBeenCalled()
    expect(window.location.search).toBe('?proyecto=clinican')
  })
})
