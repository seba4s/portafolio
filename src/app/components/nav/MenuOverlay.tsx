import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { SECTION_IDS } from '../../data/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useLanguage, type Language } from '../../context/language-context'
import { useTheme } from '../../context/theme-context'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, scrollToSection, usePrefersReducedMotion, useSmoothScroll } from '../../motion'

const LANGUAGES: readonly Language[] = ['es', 'en', 'pt', 'fr']
const FOCUSABLE = 'a[href], button:not([disabled])'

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

  const labels: Record<(typeof SECTION_IDS)[number], string> = {
    inicio: t.nav.home,
    'sobre-mi': t.nav.about,
    proyectos: t.nav.projects,
    skills: t.nav.skills,
    experiencia: t.nav.experience,
    testimonios: t.nav.testimonials,
    contacto: t.nav.contact,
  }

  // Bloqueo de scroll + marca en body mientras está abierto.
  useEffect(() => {
    if (!open) return
    document.body.dataset.menuOpen = 'true'
    const prevOverflow = document.body.style.overflow
    if (lenis) lenis.stop()
    else document.body.style.overflow = 'hidden'
    return () => {
      delete document.body.dataset.menuOpen
      if (lenis) lenis.start()
      else document.body.style.overflow = prevOverflow
    }
  }, [open, lenis])

  // Foco inicial y restauración al cerrar.
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()
    return () => previous?.focus()
  }, [open])

  if (!open) return null

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      onClose()
      return
    }
    if (e.key !== 'Tab') return
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    const current = document.activeElement
    if (e.shiftKey && (current === first || !dialogRef.current?.contains(current))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && (current === last || !dialogRef.current?.contains(current))) {
      e.preventDefault()
      first.focus()
    }
  }

  const go = (id: string) => {
    // Lenis ignora scrollTo mientras está detenido: reanudar antes de desplazar.
    lenis?.start()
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
      className="fixed inset-0 z-[60] flex flex-col bg-bg text-fg"
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-10">
        <span className="font-mono text-sm tracking-widest text-fg-muted">SL</span>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-line px-4 py-2 font-mono text-sm text-fg transition-colors hover:bg-surface"
        >
          {t.nav.close}
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center px-6 md:px-10">
        <ul className="flex flex-col gap-1">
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
                  className={`font-display text-4xl leading-tight transition-colors hover:text-accent-text md:text-6xl ${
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

      <div className="flex flex-wrap items-center gap-6 px-6 py-6 md:px-10">
        <div role="group" aria-label={t.nav.language} className="flex gap-2">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={t.language[code]}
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
