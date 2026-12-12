import { useEffect, useRef, type ComponentType, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'
import { Toaster } from 'sonner'
import { Hero } from './components/hero/Hero'
import { AboutSection } from './components/about/AboutSection'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { SkillsKeyboard } from './components/skills/SkillsKeyboard'
import { ExperienceSection } from './components/experience/ExperienceSection'
import { TestimonialsSection } from './components/testimonials/TestimonialsSection'
import { ContactSection } from './components/contact/ContactSection'
import { Navbar } from './components/nav/Navbar'
import { Footer } from './components/contact/Footer'
import { useTheme } from './context/theme-context'
import { SECTION_IDS, type SectionId } from './data/sections'
import { DURATION, EASE, usePrefersReducedMotion } from './motion'

/** Contenido de cada sección; el orden lo marca `SECTION_IDS` (Hero → … → Contacto). */
const SECTION_CONTENT: Record<SectionId, ComponentType> = {
  inicio: Hero,
  'sobre-mi': AboutSection,
  proyectos: ProjectsSection,
  skills: SkillsKeyboard,
  experiencia: ExperienceSection,
  testimonios: TestimonialsSection,
  contacto: ContactSection,
}

const PROJECT_PARAM = 'proyecto'

function OnePage() {
  const { theme } = useTheme()

  // Al cargar se limpia el hash y se vuelve arriba, salvo con ?proyecto=<slug> (vista de detalle
  // compartible): ahí se respeta la posición. Se conservan la query y history.state.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    if (!new URLSearchParams(window.location.search).has(PROJECT_PARAM)) window.scrollTo(0, 0)
    if (window.location.hash) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search)
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-bg text-fg">
      <Navbar />
      <main className="flex-1">
        {SECTION_IDS.map((id) => {
          const Content = SECTION_CONTENT[id]
          // El Hero es lo primero que se ve: sin entrada diferida.
          return id === 'inicio' ? (
            <section key={id} id={id} tabIndex={-1}>
              <Content />
            </section>
          ) : (
            <SectionFadeIn key={id} id={id}>
              <Content />
            </SectionFadeIn>
          )
        })}
      </main>
      <Footer />
      <Toaster
        position="top-right"
        theme={theme}
        toastOptions={{
          style: {
            background: 'var(--surface)',
            color: 'var(--fg)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontFamily: 'var(--font-mono)',
          },
        }}
      />
    </div>
  )
}

/**
 * Las secciones llevan tabIndex=-1 para que el menú pueda moverles el foco al navegar.
 *
 * Entrada de sección al entrar en el viewport: opacidad + translateY(24px);
 * con movimiento reducido, solo opacidad.
 */
export function SectionFadeIn({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const reduced = usePrefersReducedMotion()
  const offset = reduced ? 0 : 24
  return (
    <section id={id} ref={ref} tabIndex={-1} className="w-full">
      <motion.div
        data-section-fade
        initial={{ opacity: 0, y: offset }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: offset }}
        transition={{ duration: DURATION.section, ease: EASE }}
        className="w-full"
      >
        {children}
      </motion.div>
    </section>
  )
}

export default OnePage
