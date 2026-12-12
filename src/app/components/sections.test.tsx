import { render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mockMatchMedia } from '../../test/setup'
import { LanguageProvider } from '../context/language-context'
import { PROJECTS } from '../data/projects'
import { SKILLS } from '../data/skills'
import { translations } from '../i18n/translations'
import { AboutSection } from './about/AboutSection'
import { CountUp } from './about/CountUp'
import { ExperienceSection } from './experience/ExperienceSection'
import { TestimonialsSection } from './testimonials/TestimonialsSection'

const es = translations.es
const REDUCED = '(prefers-reduced-motion: reduce)'

function renderEs(ui: React.ReactElement) {
  return render(<LanguageProvider>{ui}</LanguageProvider>)
}

beforeEach(() => {
  window.localStorage.clear()
  mockMatchMedia({ [REDUCED]: true })
})

afterEach(() => {
  mockMatchMedia()
})

describe('CountUp', () => {
  it('con movimiento reducido muestra el valor final de inmediato', () => {
    const { container } = render(<CountUp to={385} />)
    expect(container).toHaveTextContent(/^385$/)
  })

  it('añade el sufijo al valor final', () => {
    const { container } = render(<CountUp to={6} suffix="+" />)
    expect(container).toHaveTextContent(/^6\+$/)
  })

  it('sin movimiento reducido, el valor final queda disponible para lectores de pantalla antes de animar', () => {
    mockMatchMedia()
    const { container } = render(<CountUp to={18} />)
    // IntersectionObserver está simulado (nunca entra en pantalla): el contador visible sigue en 0
    // y está oculto a lectores de pantalla; el valor final sí es accesible.
    expect(container.querySelector('[aria-hidden="true"]')).toHaveTextContent(/^0$/)
    expect(screen.getByText('18').closest('[aria-hidden="true"]')).toBeNull()
  })
})

describe('AboutSection', () => {
  it('muestra exactamente las cifras de proyectos, tests en CLINICAN y skills', () => {
    renderEs(<AboutSection />)
    const section = screen.getByRole('heading', { level: 2, name: es.about.title }).closest('div[data-section="about"]')
    expect(section).not.toBeNull()
    const values = within(section as HTMLElement)
      .getAllByRole('definition')
      .map((dd) => dd.textContent)
    expect(values).toEqual(['6', '385', String(SKILLS.length)])
    expect(PROJECTS).toHaveLength(6)
    const terms = within(section as HTMLElement)
      .getAllByRole('term')
      .map((dt) => dt.textContent)
    expect(terms).toEqual([es.about.stats.projects, es.about.stats.tests, es.about.stats.skills])
  })

  it('muestra el texto de presentación y ninguna cifra no atribuible (531, 270)', () => {
    const { container } = renderEs(<AboutSection />)
    expect(screen.getByText(es.about.body)).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/531|270/)
  })
})

describe('ExperienceSection', () => {
  const items = [1, 2, 3].map((n) => ({
    title: es.experience[`timeline${n}Title` as 'timeline1Title'],
    org: es.experience[`timeline${n}Org` as 'timeline1Org'],
    period: es.experience[`timeline${n}Period` as 'timeline1Period'],
    description: es.experience[`timeline${n}Description` as 'timeline1Description'],
  }))

  it('renderiza los ítems de la línea de tiempo en orden, con periodo, organización y descripción', () => {
    renderEs(<ExperienceSection />)
    expect(screen.getByRole('heading', { level: 2, name: new RegExp(es.experience.title) })).toBeInTheDocument()
    const list = screen.getByRole('list', { name: es.experience.timelineTitle })
    const rows = within(list).getAllByRole('listitem')
    expect(rows).toHaveLength(3)
    rows.forEach((row, i) => {
      expect(within(row).getByRole('heading', { level: 3, name: items[i].title })).toBeInTheDocument()
      expect(row).toHaveTextContent(items[i].org)
      expect(row).toHaveTextContent(items[i].period)
      expect(row).toHaveTextContent(items[i].description)
    })
  })

  it('no renderiza los grupos de tecnologías antiguos', () => {
    const { container } = renderEs(<ExperienceSection />)
    for (const text of [es.experience.stackTitle, es.experience.stackIntro, es.experience.groupBackendData, es.experience.groupTools]) {
      expect(container.textContent).not.toContain(text)
    }
    expect(container.textContent).not.toMatch(/MongoDB|GitHub/)
  })

  it('con movimiento reducido la línea de progreso queda completa (sin transformación ligada al scroll)', () => {
    const { container } = renderEs(<ExperienceSection />)
    const fill = container.querySelector('[data-timeline-fill]') as HTMLElement
    expect(fill).not.toBeNull()
    expect(fill.style.transform).toBe('')
  })
})

describe('TestimonialsSection', () => {
  const people = [
    ['Miguel Angel Mendoza Jaramillo', es.testimonials.role1, es.testimonials.text1],
    ['Angela Liliana Benavides Castillo', es.testimonials.role2, es.testimonials.text2],
    ['Juan Pablo Gallardo Rojas', es.testimonials.role3, es.testimonials.text3],
  ] as const

  it('renderiza los 3 testimonios con nombre, rol y texto', () => {
    renderEs(<TestimonialsSection />)
    expect(screen.getByRole('heading', { level: 2, name: new RegExp(es.testimonials.title) })).toBeInTheDocument()
    const cards = screen.getAllByRole('figure')
    expect(cards).toHaveLength(3)
    cards.forEach((card, i) => {
      const [name, role, text] = people[i]
      expect(card).toHaveAccessibleName(name)
      expect(card).toHaveTextContent(name)
      expect(card).toHaveTextContent(role)
      expect(within(card).getByText(text, { exact: false })).toBeInTheDocument()
    })
  })

  it('cada tarjeta se puede enfocar con el teclado (se endereza con foco)', () => {
    renderEs(<TestimonialsSection />)
    screen.getAllByRole('figure').forEach((card) => expect(card).toHaveAttribute('tabindex', '0'))
  })
})
