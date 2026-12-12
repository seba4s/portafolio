import { useRef } from 'react'
import { motion, useScroll } from 'motion/react'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, usePrefersReducedMotion } from '../../motion'
import { LONG_TITLE_SIZE, SectionTitle } from '../SectionTitle'

const ITEMS = [1, 2, 3] as const

/**
 * Trayectoria como línea de tiempo vertical. La línea lima se "llena" (scaleY) ligada al
 * progreso de scroll de la lista; con movimiento reducido se muestra completa y estática.
 */
export function ExperienceSection() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })

  const items = ITEMS.map((n) => ({
    title: t.experience[`timeline${n}Title`],
    org: t.experience[`timeline${n}Org`],
    period: t.experience[`timeline${n}Period`],
    description: t.experience[`timeline${n}Description`],
  }))

  return (
    <div className="bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 md:gap-20">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle count={items.length} size={LONG_TITLE_SIZE}>
            {t.experience.title}
          </SectionTitle>
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-fg-muted md:pb-3">{t.experience.timelineTitle}</p>
        </header>

        {/*
          Móvil/tablet: riel a la izquierda y todo el contenido a su derecha.
          lg: riel en el primer tercio; periodo a la izquierda del riel y contenido a la derecha.
        */}
        <div ref={listRef} className="relative">
          {/* Riel y relleno: decorativos. El relleno crece de arriba abajo con el scroll; usa accent-text
              (lima en oscuro, oliva en claro) para que se distinga también sobre el fondo crema. */}
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line lg:left-1/3">
            <motion.div
              data-timeline-fill=""
              style={reduced ? undefined : { scaleY: scrollYProgress }}
              className="absolute inset-0 origin-top bg-accent-text"
            />
          </div>

          <ol aria-label={t.experience.timelineTitle} className="flex flex-col gap-14 md:gap-20 lg:gap-24">
            {items.map((item, i) => (
              <motion.li
                key={i}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: DURATION.section, ease: EASE }}
                className="relative flex flex-col gap-4 pl-10 md:pl-14 lg:grid lg:grid-cols-3 lg:gap-0 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[0.3rem] grid size-[15px] place-items-center rounded-full border border-line bg-bg lg:left-[calc(100%/3-7px)] lg:top-[0.55rem]"
                >
                  <span className="size-[7px] rounded-full bg-accent-text" />
                </span>

                <p className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-2 lg:pr-14 lg:text-right">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-text lg:font-display lg:text-[clamp(1.5rem,2.4vw,2.25rem)] lg:font-bold lg:normal-case lg:leading-none lg:tracking-[-0.03em]">
                    {item.period}
                  </span>
                </p>

                <div className="min-w-0 lg:col-span-2 lg:pl-14">
                  <h3 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-bold leading-[0.95] tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-mono text-sm text-fg">{item.org}</p>
                  <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-fg-muted md:text-lg">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
