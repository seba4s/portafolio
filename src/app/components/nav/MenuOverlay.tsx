import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { SECTION_IDS } from '../../data/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLanguage, type Language } from '../../context/language-context'
import { useTheme } from '../../context/theme-context'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, scrollToSection, usePrefersReducedMotion, useSmoothScroll } from '../../motion'
import { useModal } from '../../hooks/useModal'

const LANGUAGES: readonly Language[] = ['es', 'en', 'pt', 'fr']
/** Cada idioma se nombra en sí mismo (con su `lang`), sea cual sea el idioma de la interfaz. */
const ENDONYMS: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  pt: 'Português',
  fr: 'Français',
}

interface MenuOverlayProps {
  open: boolean
  onClose: () => void
}

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const t = useTranslations()
  const { language, setLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const { lenis } = useSmoothScroll()
  const reduced = usePrefersReducedMotion()
  const active = useActiveSection(SECTION_IDS)
  const dialogRef = useRef<HTMLDivElement>(null)
  // Sección elegida: al cerrar recibe el foco en vez del botón «Menú».
  const sectionRef = useRef<HTMLElement | null>(null)

  const labels: Record<(typeof SECTION_IDS)[number], string> = {
    inicio: t.nav.home,
    'sobre-mi': t.nav.about,
    proyectos: t.nav.projects,
    skills: t.nav.skills,
    experiencia: t.nav.experience,
    testimonios: t.nav.testimonials,
    contacto: t.nav.contact,
  }

  const onKeyDown = useModal(open, dialogRef, onClose, { returnFocus: sectionRef })

  // Marca en body mientras está abierto (el teclado de skills ignora atajos con el menú abierto).
  useEffect(() => {
    if (!open) return
    document.body.dataset.menuOpen = 'true'
    return () => {
      delete document.body.dataset.menuOpen
    }
  }, [open])

  if (!open) return null

  const go = (id: string) => {
    // Lenis ignora scrollTo mientras está detenido: reanudar antes de desplazar.
    lenis?.start()
    // El foco va a la sección (tabIndex=-1) al cerrar, con preventScroll: el desplazamiento ya empezó.
    sectionRef.current = document.getElementById(id)
    onClose()
    scrollToSection(id)
  }

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      onKeyDown={onKeyDown}
      initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: reduced ? DURATION.micro : DURATION.section, ease: EASE }}
      // En pantallas bajas el contenido no cabe: el overlay se desplaza por sí mismo (Lenis está
      // detenido y la página bloqueada), sin encadenar el scroll a la página de debajo.
      data-lenis-prevent=""
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-bg text-fg"
    >
      <div className="flex shrink-0 items-center justify-between px-6 py-5 md:px-10">
        <span className="font-mono text-sm tracking-widest text-fg-muted">SL</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-line px-4 py-2 font-mono text-sm text-fg transition-colors hover:bg-surface"
        >
          {t.nav.close}
        </button>
      </div>

      {/* `my-auto` centra sin desbordar por arriba (a diferencia de justify-center) cuando no cabe. */}
      <nav className="flex flex-1 flex-col px-6 md:px-10">
        <ul className="my-auto flex flex-col gap-1">
          {SECTION_IDS.map((id) => {
            const isActive = active === id
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    go(id)
                  }}
                  className={`font-display text-[clamp(2rem,min(7svh,10vw),3.75rem)] leading-tight transition-colors hover:text-accent-text ${
                    isActive ? 'text-accent-text' : 'text-fg'
                  }`}
                >
                  {labels[id]}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="flex shrink-0 flex-wrap items-center gap-6 px-6 py-6 md:px-10">
        <div role="group" aria-label={t.nav.language} className="flex gap-2">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              // Incluye el código visible para que el nombre contenga la etiqueta (WCAG 2.5.3).
              aria-label={`${ENDONYMS[code]} (${code.toUpperCase()})`}
              aria-pressed={language === code}
              onClick={() => setLanguage(code)}
              className={`rounded-full border px-3 py-1.5 font-mono text-xs uppercase transition-colors ${
                language === code ? 'border-transparent bg-accent text-on-accent' : 'border-line text-fg hover:bg-surface'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-full border border-line px-4 py-1.5 font-mono text-xs text-fg transition-colors hover:bg-surface"
        >
          {t.nav.theme}: {t.theme[theme]}
        </button>
      </div>
    </motion.div>
  )
}
