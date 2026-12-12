import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { motion, useInView } from 'motion/react'
import { SKILLS, SKILL_COLUMNS } from '../../data/skills'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, useFinePointer, usePrefersReducedMotion } from '../../motion'
import { useMediaQuery } from '../../motion/useMediaQuery'
import './skills-keyboard.css'

const INDEX_BY_HOTKEY = new Map(SKILLS.map((s, i) => [s.hotkey, i]))
const TOTAL = String(SKILLS.length).padStart(2, '0')
const MAX_TILT_DEG = 4

/**
 * Regla R6: las hotkeys se ignoran con el menú abierto, con un diálogo modal en pantalla,
 * escribiendo en un campo o con ctrl/meta/alt (para no pisar atajos del navegador).
 */
function isHotkeyBlocked(e: KeyboardEvent): boolean {
  if (e.ctrlKey || e.metaKey || e.altKey) return true
  if (document.body.dataset.menuOpen === 'true') return true
  if (document.querySelector('[role="dialog"][aria-modal="true"]')) return true
  const editable = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])'
  return [e.target, document.activeElement].some((el) => el instanceof Element && el.closest(editable) !== null)
}

/** Siguiente índice para las flechas/Home/End en una rejilla de `cols` columnas; `null` si no hay. */
function nextIndex(key: string, index: number, cols: number): number | null | undefined {
  const rowStart = index - (index % cols)
  switch (key) {
    case 'ArrowRight':
      return index + 1 < Math.min(rowStart + cols, SKILLS.length) ? index + 1 : null
    case 'ArrowLeft':
      return index > rowStart ? index - 1 : null
    case 'ArrowDown':
      return index + cols < SKILLS.length ? index + cols : null
    case 'ArrowUp':
      return index - cols >= 0 ? index - cols : null
    case 'Home':
      return rowStart
    case 'End':
      return Math.min(rowStart + cols, SKILLS.length) - 1
    default:
      return undefined
  }
}

/**
 * Teclado de skills en CSS 3D: rejilla isométrica de keycaps (plana y apenas inclinada en
 * móvil). Cada tecla se presiona con clic/toque, con Enter/Espacio o con su letra desde el
 * teclado físico (solo con la sección en pantalla); la frase de la última tecla presionada se
 * anuncia en una región `aria-live`.
 */
export function SkillsKeyboard() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const finePointer = useFinePointer()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const cols = isDesktop ? SKILL_COLUMNS.md : SKILL_COLUMNS.base
  const tiltEnabled = isDesktop && finePointer && !reduced

  const [active, setActive] = useState<number | null>(null)
  const [focusIndex, setFocusIndex] = useState(0)
  const keyRefs = useRef<(HTMLButtonElement | null)[]>([])
  const stageRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  // Las hotkeys solo escuchan con la sección en pantalla (banda central del viewport), para no
  // reaccionar a letras tecleadas mientras se lee otra parte de la página.
  const inView = useInView(rootRef, { margin: '-20% 0px -20% 0px' })
  const frame = useRef(0)
  const hintId = useId()

  const press = useCallback((index: number) => {
    setActive(index)
    setFocusIndex(index)
  }, [])

  useEffect(() => {
    if (!inView) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.defaultPrevented || e.key.length !== 1) return
      const index = INDEX_BY_HOTKEY.get(e.key.toLowerCase())
      if (index === undefined || isHotkeyBlocked(e)) return
      e.preventDefault()
      press(index)
      // Si el foco ya estaba en el teclado, lo sigue (roving tabindex coherente); si no, no se roba.
      if (keyRefs.current.some((el) => el !== null && el === document.activeElement)) keyRefs.current[index]?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [press, inView])

  const resetTilt = useCallback(() => {
    cancelAnimationFrame(frame.current)
    stageRef.current?.style.removeProperty('--tilt-x')
    stageRef.current?.style.removeProperty('--tilt-z')
  }, [])

  useEffect(() => {
    if (!tiltEnabled) resetTilt()
    return () => cancelAnimationFrame(frame.current)
  }, [tiltEnabled, resetTilt])

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled) return
    const stage = e.currentTarget
    const { clientX, clientY } = e
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const r = stage.getBoundingClientRect()
      const nx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1))
      const ny = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1))
      stage.style.setProperty('--tilt-x', `${(-ny * MAX_TILT_DEG).toFixed(2)}deg`)
      stage.style.setProperty('--tilt-z', `${(nx * MAX_TILT_DEG).toFixed(2)}deg`)
    })
  }

  const onKeyNav = (e: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = nextIndex(e.key, index, cols)
    if (next === undefined) return
    e.preventDefault()
    if (next === null) return
    setFocusIndex(next)
    keyRefs.current[next]?.focus()
  }

  const current = active === null ? null : SKILLS[active]
  const enter = reduced ? { opacity: 0 } : { opacity: 0, y: 24 }
  const shown = reduced ? { opacity: 1 } : { opacity: 1, y: 0 }

  return (
    <div ref={rootRef} data-skills-root="" className="overflow-x-clip bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      {/*
        Debajo de xl, cabecera, pantalla y tablero son hermanos en una columna flex: así la pantalla
        (sticky) puede quedar fija bajo la navbar mientras se recorre todo el tablero. En xl, rejilla
        de 2 columnas: cabecera y pantalla a la izquierda, tablero a la derecha ocupando ambas filas.
      */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 md:gap-10 xl:grid xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:grid-rows-[1fr_1fr] xl:gap-x-8 xl:gap-y-10">
        <header className="flex flex-col gap-4 xl:col-start-1 xl:row-start-1 xl:self-end">
          <motion.h2
            initial={enter}
            whileInView={shown}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: DURATION.section, ease: EASE }}
            className="flex items-start gap-3 font-display text-[clamp(3rem,10vw,8.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.05em]"
          >
            {t.skills.title}{' '}
            <span className="mt-[0.2em] font-mono text-[clamp(0.75rem,1.2vw,1rem)] font-normal tracking-normal text-accent-text">
              ({SKILLS.length})
            </span>
          </motion.h2>
          <p id={hintId} className="font-mono text-sm text-fg-muted md:text-base">
            {t.skills.hint}
          </p>
        </header>

        {/* Pantalla del teclado: debajo de xl queda fija bajo la navbar mientras se recorre la rejilla. */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="skills-readout sticky top-20 z-10 min-h-[8.5rem] rounded-[1.25rem] border border-line bg-surface p-5 shadow-[0_12px_32px_-12px_var(--bg)] md:min-h-[9.5rem] md:p-6 xl:static xl:col-start-1 xl:row-start-2 xl:self-start xl:shadow-none"
        >
          {current ? (
            <motion.div
              key={current.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.micro, ease: EASE }}
              className="flex flex-col gap-2"
            >
              <div aria-hidden="true" className="flex items-center gap-3 font-mono text-xs text-fg-muted">
                <span className="size-2.5 rounded-[3px] ring-1 ring-line" style={{ backgroundColor: current.color }} />
                <span>
                  {String(active! + 1).padStart(2, '0')}/{TOTAL}
                </span>
                <kbd className="ml-auto rounded-md border border-line px-2 py-0.5 font-mono text-xs text-fg">
                  {current.hotkey.toUpperCase()}
                </kbd>
              </div>
              <p className="font-display text-3xl font-bold tracking-[-0.03em] md:text-4xl">{current.label}</p>
              <p className="text-pretty text-[15px] leading-snug text-fg md:text-base">
                {(t.skillItems as Record<string, string>)[current.id]}
              </p>
            </motion.div>
          ) : (
            <div className="flex h-full flex-col justify-between gap-6">
              <span aria-hidden="true" className="font-mono text-xs text-fg-muted">
                --/{TOTAL}
              </span>
              <p className="text-pretty text-[15px] leading-snug text-fg-muted md:text-base">{t.skills.idle}</p>
            </div>
          )}
        </div>

        <motion.div
          ref={stageRef}
          initial={enter}
          whileInView={shown}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: DURATION.section, ease: EASE, delay: 0.1 }}
          onPointerMove={onPointerMove}
          onPointerLeave={resetTilt}
          className="kb-stage xl:col-start-2 xl:row-span-2 xl:row-start-1"
        >
          <div className="kb-board" role="group" aria-label={t.skills.keyboardLabel} aria-describedby={hintId}>
            {SKILLS.map((skill, i) => (
              <button
                key={skill.id}
                ref={(el) => {
                  keyRefs.current[i] = el
                }}
                type="button"
                className="kb-key"
                style={{ '--key': skill.color, '--ink': skill.ink } as CSSProperties}
                tabIndex={i === focusIndex ? 0 : -1}
                aria-pressed={active === i}
                aria-keyshortcuts={skill.hotkey.toUpperCase()}
                data-pressed={active === i ? 'true' : 'false'}
                onClick={() => press(i)}
                onKeyDown={(e) => onKeyNav(e, i)}
                onFocus={() => setFocusIndex(i)}
              >
                <span className="kb-cap">
                  <span className="kb-cap-top" aria-hidden="true">
                    <span className="kb-cap-hotkey">{skill.hotkey.toUpperCase()}</span>
                    <span className="kb-led" />
                  </span>
                  <span className="kb-cap-icon">{skill.icon}</span>
                  <span className="kb-cap-label">{skill.label}</span>
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
