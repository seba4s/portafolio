import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mockMatchMedia, setIntersecting } from '../../../test/setup'
import { LanguageProvider } from '../../context/language-context'
import { contrastRatio } from '../../design/contrast'
import { SKILLS, SKILL_COLUMNS } from '../../data/skills'
import { translations } from '../../i18n/translations'
import { SkillsKeyboard } from './SkillsKeyboard'

const es = translations.es
const REACT = SKILLS.find((s) => s.id === 'react')!

/** Monta el teclado; por defecto simula que la sección está en pantalla (las hotkeys solo escuchan ahí). */
function setup({ inView = true }: { inView?: boolean } = {}) {
  const user = userEvent.setup()
  render(
    <LanguageProvider>
      <input aria-label="campo" />
      <SkillsKeyboard />
    </LanguageProvider>,
  )
  if (inView) act(() => setIntersecting(true, skillsRoot()))
  return user
}

function skillsRoot() {
  const root = document.querySelector('[data-skills-root]')
  expect(root).not.toBeNull()
  return root as Element
}

function keys() {
  return within(screen.getByRole('group', { name: es.skills.keyboardLabel })).getAllByRole('button')
}

function liveRegion() {
  const region = document.querySelector('[aria-live="polite"]')
  expect(region).not.toBeNull()
  return region as HTMLElement
}

beforeEach(() => {
  window.localStorage.clear()
  mockMatchMedia()
})

afterEach(() => {
  delete document.body.dataset.menuOpen
  document.querySelectorAll('[data-test-dialog]').forEach((el) => el.remove())
  mockMatchMedia()
})

describe('datos de skills', () => {
  it('hay 18 teclas con id y hotkey únicas (una letra)', () => {
    expect(SKILLS).toHaveLength(18)
    expect(new Set(SKILLS.map((s) => s.id)).size).toBe(SKILLS.length)
    const hotkeys = SKILLS.map((s) => s.hotkey)
    hotkeys.forEach((k) => expect(k).toMatch(/^[a-z]$/))
    expect(new Set(hotkeys).size).toBe(SKILLS.length)
  })

  it.each(SKILLS.map((s) => [s.label, s] as const))('%s: el texto del keycap tiene contraste AA sobre su color', (_, s) => {
    expect(s.color).toMatch(/^#[0-9A-F]{6}$/i)
    expect(s.ink).toMatch(/^#[0-9A-F]{6}$/i)
    expect(contrastRatio(s.color, s.ink)).toBeGreaterThanOrEqual(4.5)
  })

  it.each(['es', 'en', 'pt', 'fr'] as const)('%s tiene una frase para cada tecla', (lang) => {
    const items = translations[lang].skillItems as Record<string, string>
    expect(Object.keys(items).sort()).toEqual(SKILLS.map((s) => s.id).sort())
  })
})

describe('SkillsKeyboard', () => {
  it('muestra el título, el hint y un botón por tecla con su label como nombre', () => {
    setup()
    expect(screen.getByRole('heading', { level: 2 })).toHaveAccessibleName(`${es.skills.title} (${SKILLS.length})`)
    expect(screen.getByText(es.skills.hint)).toBeInTheDocument()
    const buttons = keys()
    expect(buttons).toHaveLength(SKILLS.length)
    buttons.forEach((b, i) => {
      expect(b).toHaveAccessibleName(SKILLS[i].label)
      expect(b).toHaveAttribute('aria-keyshortcuts', SKILLS[i].hotkey.toUpperCase())
    })
  })

  it('la pantalla y el tablero comparten contenedor (la pantalla puede quedar fija mientras se recorre la rejilla en móvil)', () => {
    setup()
    const group = screen.getByRole('group', { name: es.skills.keyboardLabel })
    expect(liveRegion().parentElement).toContainElement(group)
  })

  it('roving tabindex: solo una tecla es tabulable y ArrowRight/ArrowLeft recorren la fila', async () => {
    const user = setup()
    const buttons = keys()
    expect(buttons.filter((b) => b.tabIndex === 0)).toHaveLength(1)
    expect(buttons[0]).toHaveAttribute('tabindex', '0')

    act(() => buttons[0].focus())
    await user.keyboard('{ArrowRight}')
    expect(buttons[1]).toHaveFocus()
    expect(buttons[1]).toHaveAttribute('tabindex', '0')
    expect(buttons[0]).toHaveAttribute('tabindex', '-1')

    await user.keyboard('{ArrowLeft}')
    expect(buttons[0]).toHaveFocus()
  })

  it('ArrowRight no salta de fila al final de una fila', async () => {
    const user = setup()
    const buttons = keys()
    const lastInRow = SKILL_COLUMNS.base - 1
    act(() => buttons[lastInRow].focus())
    await user.keyboard('{ArrowRight}')
    expect(buttons[lastInRow]).toHaveFocus()
  })

  it('ArrowDown/ArrowUp mueven a la tecla de abajo/arriba (3 columnas en móvil)', async () => {
    const user = setup()
    const buttons = keys()
    act(() => buttons[1].focus())
    await user.keyboard('{ArrowDown}')
    expect(buttons[1 + SKILL_COLUMNS.base]).toHaveFocus()
    await user.keyboard('{ArrowUp}')
    expect(buttons[1]).toHaveFocus()
  })

  it('ArrowDown usa 6 columnas desde 768 px', async () => {
    mockMatchMedia({ '(min-width: 768px)': true })
    const user = setup()
    const buttons = keys()
    act(() => buttons[1].focus())
    await user.keyboard('{ArrowDown}')
    expect(buttons[1 + SKILL_COLUMNS.md]).toHaveFocus()
  })

  it('pulsar la hotkey de React con el foco en body la presiona y anuncia su frase', async () => {
    const user = setup()
    expect(document.body).toHaveFocus()
    await user.keyboard(REACT.hotkey)
    const react = screen.getByRole('button', { name: REACT.label })
    expect(react).toHaveAttribute('data-pressed', 'true')
    expect(react).toHaveAttribute('aria-pressed', 'true')
    expect(liveRegion()).toHaveTextContent(es.skillItems.react)
    keys()
      .filter((b) => b !== react)
      .forEach((b) => expect(b).not.toHaveAttribute('data-pressed', 'true'))
    // El foco no se roba: sigue en body, pero la tecla queda como punto de entrada del Tab.
    expect(document.body).toHaveFocus()
    expect(react).toHaveAttribute('tabindex', '0')
  })

  it('fuera de pantalla las hotkeys no hacen nada; al entrar escuchan y al salir dejan de hacerlo', async () => {
    const user = setup({ inView: false })
    const react = screen.getByRole('button', { name: REACT.label })
    const python = screen.getByRole('button', { name: 'Python' })
    await user.keyboard(REACT.hotkey)
    expect(react).not.toHaveAttribute('data-pressed', 'true')

    act(() => setIntersecting(true, skillsRoot()))
    await user.keyboard(REACT.hotkey)
    expect(react).toHaveAttribute('data-pressed', 'true')

    act(() => setIntersecting(false, skillsRoot()))
    await user.keyboard('p')
    expect(python).not.toHaveAttribute('data-pressed', 'true')
    expect(react).toHaveAttribute('data-pressed', 'true')
  })

  it('si el foco ya está en el teclado, la hotkey lo lleva a la tecla presionada', async () => {
    const user = setup()
    const python = screen.getByRole('button', { name: 'Python' })
    act(() => python.focus())
    await user.keyboard(REACT.hotkey)
    const react = screen.getByRole('button', { name: REACT.label })
    expect(react).toHaveFocus()
    expect(react).toHaveAttribute('tabindex', '0')
    expect(python).toHaveAttribute('tabindex', '-1')
  })

  it('la hotkey acepta mayúscula (Shift)', async () => {
    const user = setup()
    await user.keyboard(REACT.hotkey.toUpperCase())
    expect(screen.getByRole('button', { name: REACT.label })).toHaveAttribute('data-pressed', 'true')
  })

  it('hacer clic en una tecla la presiona y suelta la anterior', async () => {
    const user = setup()
    const python = screen.getByRole('button', { name: 'Python' })
    const java = screen.getByRole('button', { name: 'Java' })
    await user.click(python)
    expect(python).toHaveAttribute('data-pressed', 'true')
    expect(liveRegion()).toHaveTextContent(es.skillItems.python)
    await user.click(java)
    expect(java).toHaveAttribute('data-pressed', 'true')
    expect(python).not.toHaveAttribute('data-pressed', 'true')
    expect(liveRegion()).toHaveTextContent(es.skillItems.java)
  })

  it('con el foco en un input la hotkey no cambia nada', async () => {
    const user = setup()
    await user.click(screen.getByRole('textbox', { name: 'campo' }))
    await user.keyboard(REACT.hotkey)
    expect(screen.getByRole('button', { name: REACT.label })).not.toHaveAttribute('data-pressed', 'true')
    expect(liveRegion()).not.toHaveTextContent(es.skillItems.react)
  })

  it('con el menú abierto la hotkey no cambia nada', async () => {
    const user = setup()
    document.body.dataset.menuOpen = 'true'
    await user.keyboard(REACT.hotkey)
    expect(screen.getByRole('button', { name: REACT.label })).not.toHaveAttribute('data-pressed', 'true')
  })

  it('con un diálogo modal abierto la hotkey no cambia nada', async () => {
    const user = setup()
    const dialog = document.createElement('div')
    dialog.setAttribute('role', 'dialog')
    dialog.setAttribute('aria-modal', 'true')
    dialog.dataset.testDialog = ''
    document.body.appendChild(dialog)
    await user.keyboard(REACT.hotkey)
    expect(screen.getByRole('button', { name: REACT.label })).not.toHaveAttribute('data-pressed', 'true')
  })

  it.each([['ctrlKey'], ['metaKey'], ['altKey']] as const)('ignora la hotkey con %s', (modifier) => {
    setup()
    fireEvent.keyDown(document.body, { key: REACT.hotkey, [modifier]: true })
    expect(screen.getByRole('button', { name: REACT.label })).not.toHaveAttribute('data-pressed', 'true')
  })

  it('con puntero fino en escritorio el tablero se inclina siguiendo el puntero', async () => {
    mockMatchMedia({ '(min-width: 768px)': true, '(pointer: fine)': true })
    setup()
    const stage = document.querySelector<HTMLElement>('.kb-stage')!
    fireEvent.pointerMove(stage, { clientX: 10, clientY: 10 })
    await waitFor(() => expect(stage.style.getPropertyValue('--tilt-x')).not.toBe(''))
  })

  it('con movimiento reducido no hay inclinación', async () => {
    mockMatchMedia({ '(min-width: 768px)': true, '(pointer: fine)': true, '(prefers-reduced-motion: reduce)': true })
    setup()
    const stage = document.querySelector<HTMLElement>('.kb-stage')!
    fireEvent.pointerMove(stage, { clientX: 10, clientY: 10 })
    await act(() => new Promise((r) => setTimeout(r, 50)))
    expect(stage.style.getPropertyValue('--tilt-x')).toBe('')
    expect(stage.style.getPropertyValue('--tilt-z')).toBe('')
  })

  it('las frases cambian de idioma con el contexto', async () => {
    window.localStorage.setItem('portfolio-language', 'en')
    const user = setup()
    await user.keyboard(REACT.hotkey)
    expect(liveRegion()).toHaveTextContent(translations.en.skillItems.react)
  })
})
