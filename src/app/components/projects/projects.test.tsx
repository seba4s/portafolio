import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from '../../../test/setup'
import { LanguageProvider, useLanguage } from '../../context/language-context'
import { translations } from '../../i18n/translations'
import { ProjectsSection } from './ProjectsSection'

const ORDER = ['CLINICAN', 'StreamChat', 'Pulso', 'ONE GAME', 'CODEX', 'KUNTUR']

let language: ReturnType<typeof useLanguage> | null = null
function LanguageProbe() {
  language = useLanguage()
  return null
}

function setup(url = '/') {
  window.history.replaceState(null, '', url)
  const user = userEvent.setup()
  render(
    <LanguageProvider>
      <LanguageProbe />
      <ProjectsSection />
    </LanguageProvider>,
  )
  return user
}

afterEach(() => {
  mockMatchMedia()
})

beforeEach(() => {
  window.localStorage.clear()
  window.history.replaceState(null, '', '/')
  language = null
})

describe('ProjectsSection', () => {
  it('renderiza CLINICAN destacado y luego 5 tarjetas en el orden del spec', () => {
    setup()
    const articles = screen.getAllByRole('article')
    expect(articles).toHaveLength(6)
    articles.forEach((article, i) => expect(article).toHaveAccessibleName(ORDER[i]))
    expect(articles[0]).toHaveAttribute('data-featured', 'true')
    articles.slice(1).forEach((article) => expect(article).not.toHaveAttribute('data-featured'))
  })

  it('clic en la tarjeta de Pulso abre el diálogo y escribe ?proyecto=pulso', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Pulso' }))
    const dialog = screen.getByRole('dialog', { name: 'Pulso' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(window.location.search).toBe('?proyecto=pulso')
  })

  it('Escape cierra, quita el parámetro y devuelve el foco a la tarjeta', async () => {
    const user = setup()
    const trigger = screen.getByRole('button', { name: 'Pulso' })
    await user.click(trigger)
    expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement)
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => expect(window.location.search).toBe(''))
    expect(trigger).toHaveFocus()
  })

  it('el botón atrás (popstate) cierra el diálogo', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'StreamChat' }))
    expect(screen.getByRole('dialog', { name: 'StreamChat' })).toBeInTheDocument()
    act(() => window.history.back())
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(window.location.search).toBe('')
  })

  it('al montar con ?proyecto=clinican el diálogo empieza abierto', () => {
    setup('/?proyecto=clinican')
    expect(screen.getByRole('dialog', { name: 'CLINICAN' })).toBeInTheDocument()
    expect(window.location.search).toBe('?proyecto=clinican')
  })

  it('cerrar un diálogo abierto por enlace directo quita el parámetro sin salir de la página', async () => {
    const user = setup('/?proyecto=clinican')
    const dialog = screen.getByRole('dialog', { name: 'CLINICAN' })
    await user.click(within(dialog).getByRole('button', { name: translations.es.projects.close }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(window.location.search).toBe('')
    expect(window.location.pathname).toBe('/')
  })

  it('tras recargar con el detalle abierto, cerrar reemplaza la URL en vez de retroceder', async () => {
    // Una recarga conserva history.state: la entrada sigue marcada como creada por `open`.
    window.history.replaceState({ __projectDetail: true, keep: 1 }, '', '/?proyecto=clinican')
    const back = vi.spyOn(window.history, 'back')
    try {
      const user = userEvent.setup()
      render(
        <LanguageProvider>
          <ProjectsSection />
        </LanguageProvider>,
      )
      expect(screen.getByRole('dialog', { name: 'CLINICAN' })).toBeInTheDocument()
      // Al montar se quita la marca (y se conserva el resto del estado).
      expect(window.history.state).toEqual({ keep: 1 })
      await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: translations.es.projects.close }))
      await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
      expect(back).not.toHaveBeenCalled()
      expect(window.location.search).toBe('')
      expect(window.location.pathname).toBe('/')
    } finally {
      back.mockRestore()
    }
  })

  it.each(['/?proyecto=foo', '/?proyecto='])('al montar con %s no hay diálogo y se limpia la URL', (url) => {
    expect(() => setup(url)).not.toThrow()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(window.location.search).toBe('')
  })

  it('cambiar el idioma con el diálogo abierto traduce el resumen y lo mantiene abierto', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Pulso' }))
    const dialog = screen.getByRole('dialog', { name: 'Pulso' })
    expect(within(dialog).getByText(translations.es.projectItems.pulso.summary)).toBeInTheDocument()
    act(() => language!.setLanguage('en'))
    const after = screen.getByRole('dialog', { name: 'Pulso' })
    expect(within(after).getByText(translations.en.projectItems.pulso.summary)).toBeInTheDocument()
    expect(window.location.search).toBe('?proyecto=pulso')
  })

  it('la tarjeta de KUNTUR no tiene enlaces y muestra projects.noLinks', () => {
    setup()
    const kuntur = screen.getByRole('article', { name: 'KUNTUR' })
    expect(within(kuntur).queryAllByRole('link')).toHaveLength(0)
    expect(within(kuntur).getByText(translations.es.projects.noLinks)).toBeInTheDocument()
  })

  it('los enlaces externos abren en otra pestaña con rel seguro', () => {
    setup()
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('las métricas sin valor muestran solo su etiqueta traducida', () => {
    setup()
    const kuntur = screen.getByRole('article', { name: 'KUNTUR' })
    expect(within(kuntur).getByText(translations.es.projectMetrics.ringTopology)).toBeInTheDocument()
    expect(within(kuntur).getByText('5')).toBeInTheDocument()
  })

  it('atrapa el foco dentro del diálogo y bloquea el scroll del body', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'CODEX' }))
    const dialog = screen.getByRole('dialog', { name: 'CODEX' })
    expect(document.body.style.overflow).toBe('hidden')
    for (let i = 0; i < 12; i++) {
      await user.tab()
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    }
    for (let i = 0; i < 12; i++) {
      await user.tab({ shift: true })
      expect(dialog).toContainElement(document.activeElement as HTMLElement)
    }
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(document.body.style.overflow).toBe('')
  })

  it('Shift+Tab justo al abrir mantiene el foco dentro del diálogo (va al último enfocable)', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Pulso' }))
    const dialog = screen.getByRole('dialog', { name: 'Pulso' })
    expect(dialog).toHaveFocus()
    await user.tab({ shift: true })
    const focusables = dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    expect(focusables[focusables.length - 1]).toHaveFocus()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('clic en la portada del destacado abre el detalle y al cerrar el foco vuelve a «Ver detalle»', async () => {
    const user = setup()
    const featured = screen.getByRole('article', { name: 'CLINICAN' })
    await user.click(featured.querySelector('[data-tilt]')!)
    expect(screen.getByRole('dialog', { name: 'CLINICAN' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(within(featured).getByRole('button', { name: translations.es.projects.viewDetail })).toHaveFocus()
  })

  it('las métricas no usan <dl> con <dd> sin <dt>', () => {
    setup()
    for (const dl of document.querySelectorAll('dl')) {
      for (const group of dl.children) {
        const tags = [...group.children].map((c) => c.tagName)
        expect(tags.includes('DD') ? tags.includes('DT') : true).toBe(true)
      }
    }
  })

  it('clic en el fondo cierra el diálogo', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: 'Pulso' }))
    await user.click(screen.getByTestId('project-detail-backdrop'))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('el tilt del destacado solo se activa con puntero fino y sin movimiento reducido', () => {
    mockMatchMedia({ '(pointer: fine)': true })
    const { unmount } = render(
      <LanguageProvider>
        <ProjectsSection />
      </LanguageProvider>,
    )
    expect(document.querySelector('[data-tilt]')).toHaveAttribute('data-tilt', 'on')
    unmount()

    mockMatchMedia({ '(pointer: fine)': true, '(prefers-reduced-motion: reduce)': true })
    setup()
    expect(document.querySelector('[data-tilt]')).toHaveAttribute('data-tilt', 'off')
  })

  it('el tilt está desactivado con puntero táctil', () => {
    mockMatchMedia({ '(pointer: fine)': false })
    setup()
    expect(document.querySelector('[data-tilt]')).toHaveAttribute('data-tilt', 'off')
  })
})
