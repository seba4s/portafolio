import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))
vi.mock('../../motion', async (orig) => ({
  ...(await orig<typeof import('../../motion')>()),
  scrollToSection: vi.fn(),
}))

import { toast } from 'sonner'
import { scrollToSection } from '../../motion'
import { LanguageProvider } from '../../context/language-context'
import { CONTACT } from '../../data/contact'
import { ContactSection } from './ContactSection'
import { CopyEmailButton } from './CopyEmailButton'
import { Footer } from './Footer'

const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

function setClipboard(value: unknown) {
  Object.defineProperty(navigator, 'clipboard', { value, configurable: true, writable: true })
}

beforeEach(() => {
  window.localStorage.clear()
  vi.mocked(toast.success).mockClear()
  vi.mocked(toast.error).mockClear()
})

afterEach(() => {
  if (original) Object.defineProperty(navigator, 'clipboard', original)
  else delete (navigator as unknown as Record<string, unknown>).clipboard
})

describe('CopyEmailButton', () => {
  it('copia el email y muestra el toast de éxito', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setClipboard({ writeText })
    render(<LanguageProvider><CopyEmailButton email={CONTACT.email} /></LanguageProvider>)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar email' }))
    expect(writeText).toHaveBeenCalledWith(CONTACT.email)
    expect(toast.success).toHaveBeenCalledWith('¡Copiado!')
  })

  it('sin navigator.clipboard muestra el toast de error con el email, sin lanzar', async () => {
    setClipboard(undefined)
    render(<LanguageProvider><CopyEmailButton email={CONTACT.email} /></LanguageProvider>)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar email' }))
    expect(toast.success).not.toHaveBeenCalled()
    expect(vi.mocked(toast.error).mock.calls[0][0]).toContain(CONTACT.email)
  })

  it('si writeText rechaza muestra el toast de error con el email, sin lanzar', async () => {
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) })
    render(<LanguageProvider><CopyEmailButton email={CONTACT.email} /></LanguageProvider>)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar email' }))
    expect(toast.success).not.toHaveBeenCalled()
    expect(vi.mocked(toast.error).mock.calls[0][0]).toContain(CONTACT.email)
  })
})

describe('ContactSection', () => {
  function renderSection() {
    return render(<LanguageProvider><ContactSection /></LanguageProvider>)
  }

  it('muestra el titular, mailto, GitHub, LinkedIn y CV descargable', () => {
    renderSection()
    expect(screen.getByRole('heading', { name: '¿Hablamos?' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Escribir email' })).toHaveAttribute('href', `mailto:${CONTACT.email}`)
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', CONTACT.github)
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', CONTACT.linkedin)
    const cv = screen.getByRole('link', { name: 'Descargar CV' })
    expect(cv).toHaveAttribute('href', CONTACT.cvPath)
    expect(cv).toHaveAttribute('download')
  })

  it('no tiene formulario ni textarea', () => {
    const { container } = renderSection()
    expect(container.querySelector('form')).toBeNull()
    expect(container.querySelector('textarea')).toBeNull()
  })
})

describe('Footer', () => {
  it('muestra monograma, enlaces y año dinámico', () => {
    render(<LanguageProvider><Footer /></LanguageProvider>)
    expect(screen.getByText('SL')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', CONTACT.github)
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', CONTACT.linkedin)
    expect(screen.getByText(new RegExp(String(new Date().getFullYear())))).toBeInTheDocument()
  })

  it('el botón de volver arriba va a inicio', async () => {
    render(<LanguageProvider><Footer /></LanguageProvider>)
    await userEvent.click(screen.getByRole('button', { name: 'Volver arriba' }))
    expect(scrollToSection).toHaveBeenCalledWith('inicio')
  })

  it.each([
    ['en', 'Back to top'],
    ['pt', 'Voltar ao topo'],
    ['fr', 'Retour en haut'],
  ])('en %s el botón de volver arriba se llama «%s»', (lang, name) => {
    window.localStorage.setItem('portfolio-language', lang)
    render(<LanguageProvider><Footer /></LanguageProvider>)
    expect(screen.getByRole('button', { name })).toBeInTheDocument()
  })
})
