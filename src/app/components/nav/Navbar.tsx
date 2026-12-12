import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, scrollToSection, usePrefersReducedMotion } from '../../motion'
import { MenuOverlay } from './MenuOverlay'

const HIDE_AFTER = 80

export function Navbar() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  // Con el foco dentro (teclado), el header se muestra aunque se haya ocultado al hacer scroll.
  const [focusWithin, setFocusWithin] = useState(false)
  const last = useRef(0)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    setHidden(y > HIDE_AFTER && y > last.current)
    last.current = y
  })

  const concealed = hidden && !reduced && !open && !focusWithin

  const pill =
    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-sm transition-transform duration-200 hover:scale-[1.03]'

  return (
    <>
      <motion.header
        animate={{ y: concealed ? '-120%' : '0%' }}
        transition={{ duration: DURATION.micro, ease: EASE }}
        data-concealed={concealed || undefined}
        onFocus={() => setFocusWithin(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false)
        }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('inicio')
          }}
          className="font-display text-xl tracking-tight text-fg"
        >
          SL <span className="sr-only">— {t.nav.home}</span>
        </a>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={`${pill} border border-line bg-surface text-fg`}
          >
            {t.nav.menu}
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contacto')}
            className={`${pill} bg-accent text-on-accent`}
          >
            {t.nav.contact}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </motion.header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
