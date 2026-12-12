import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from '../../../test/setup'

vi.mock('../../motion', async (orig) => ({
  ...(await orig<typeof import('../../motion')>()),
  scrollToSection: vi.fn(),
}))

import { scrollToSection } from '../../motion'
import { LanguageProvider } from '../../context/language-context'
import { CONTACT } from '../../data/contact'
import { CursorReveal } from './CursorReveal'
import { Hero } from './Hero'

const RM = '(prefers-reduced-motion: reduce)'
const FINE = '(pointer: fine)'

function renderReveal() {
  render(<CursorReveal base="/base.jpg" reveal="/reveal.jpg" alt="Retrato de Sebastián" />)
  const base = screen.getByRole('img', { name: 'Retrato de Sebastián' })
  const root = base.closest('[data-cursor-reveal]') as HTMLElement
  return { base, root }
}

beforeEach(() => {
  vi.mocked(scrollToSection).mockClear()
  window.localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('CursorReveal', () => {
  it('con puntero fino, pointermove fija --x/--y relativos al rect del contenedor', () => {
    mockMatchMedia({ [FINE]: true, [RM]: false })
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0)
      return 1
    })
    const { root } = renderReveal()
    expect(root).toHaveAttribute('data-mode', 'pointer')
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
      left: 100, top: 50, right: 500, bottom: 550, width: 400, height: 500, x: 100, y: 50,
      toJSON: () => ({}),
    })
    fireEvent.pointerMove(root, { clientX: 160, clientY: 130 })
    expect(root.style.getPropertyValue('--x')).toBe('60px')
    expect(root.style.getPropertyValue('--y')).toBe('80px')
  })

  it('con puntero grueso y movimiento normal, la capa reveal está en modo auto', () => {
    mockMatchMedia({ [FINE]: false, [RM]: false })
    const { root } = renderReveal()
    expect(root).toHaveAttribute('data-mode', 'auto')
    const layer = root.querySelector('[data-reveal-layer]')
    expect(layer).toHaveAttribute('data-mode', 'auto')
  })

  it('con movimiento reducido es estática y no renderiza la capa reveal', () => {
    mockMatchMedia({ [FINE]: true, [RM]: true })
    const { root } = renderReveal()
    expect(root).toHaveAttribute('data-mode', 'static')
    expect(root.querySelector('[data-reveal-layer]')).toBeNull()
    expect(root.querySelectorAll('img')).toHaveLength(1)
  })

  it('solo la imagen base tiene alt; la de reveal es decorativa (alt="")', () => {
    mockMatchMedia({ [FINE]: true, [RM]: false })
    const { root } = renderReveal()
    const imgs = Array.from(root.querySelectorAll('img'))
    expect(imgs).toHaveLength(2)
    expect(imgs.filter((img) => img.getAttribute('alt') !== '')).toHaveLength(1)
    const revealImg = root.querySelector('[data-reveal-layer] img')
    expect(revealImg).toHaveAttribute('alt', '')
    expect(screen.getAllByRole('img')).toHaveLength(1)
  })
})

describe('Hero', () => {
  function renderHero() {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <Hero />
      </LanguageProvider>,
    )
    return user
  }

  it('muestra el nombre en un h1 y los CTA de proyectos y CV', async () => {
    mockMatchMedia({ [FINE]: false, [RM]: false })
    const user = renderHero()
    expect(screen.getByRole('heading', { level: 1, name: 'Sebastián López' })).toBeInTheDocument()

    const cv = screen.getByRole('link', { name: /Descargar CV/ })
    expect(cv).toHaveAttribute('href', CONTACT.cvPath)
    expect(cv).toHaveAttribute('download')

    await user.click(screen.getByRole('link', { name: /Ver proyectos/ }))
    expect(scrollToSection).toHaveBeenCalledWith('proyectos')
  })

  it('muestra el rol del usuario como subtítulo', () => {
    mockMatchMedia({ [FINE]: false, [RM]: false })
    renderHero()
    expect(
      screen.getByText('Estudiante de Ingeniería de Software | Desarrollador Full Stack'),
    ).toBeInTheDocument()
  })

  it('con movimiento reducido no aplica transformaciones de parallax al nombre', () => {
    mockMatchMedia({ [FINE]: false, [RM]: true })
    renderHero()
    const h1 = screen.getByRole('heading', { level: 1 })
    h1.querySelectorAll<HTMLElement>('[data-parallax-line]').forEach((line) => {
      expect(line.style.transform).toBe('')
    })
    expect(h1.querySelectorAll('[data-parallax-line]')).toHaveLength(2)
  })

  it('con movimiento normal cada línea del nombre está ligada a un transform de parallax', () => {
    mockMatchMedia({ [FINE]: false, [RM]: false })
    renderHero()
    const lines = screen.getByRole('heading', { level: 1 }).querySelectorAll<HTMLElement>('[data-parallax-line]')
    expect(lines).toHaveLength(2)
    lines.forEach((line) => expect(line.style.transform).not.toBe(''))
  })
})
