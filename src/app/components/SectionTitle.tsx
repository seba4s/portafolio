import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { DURATION, EASE, usePrefersReducedMotion } from '../motion'

/**
 * Tamaño para títulos largos ("Testimonials", "Témoignages", "Experiência"): baja el mínimo
 * a 2.5rem para que título y contador quepan en una línea a 375 px en los 4 idiomas.
 */
export const LONG_TITLE_SIZE = 'text-[clamp(2.5rem,10.6vw,8.5rem)]'

/**
 * Título de sección con el mismo lenguaje que Proyectos y Skills: display en mayúsculas,
 * enorme y apretado, con un contador opcional en mono como superíndice ("(03)").
 * `size` permite bajar el mínimo en palabras largas (p. ej. "Testimonials") para que no
 * desborden a 375 px.
 */
export function SectionTitle({
  children,
  count,
  size = 'text-[clamp(3rem,10vw,8.5rem)]',
  className = '',
}: {
  children: ReactNode
  count?: number
  size?: string
  className?: string
}) {
  const reduced = usePrefersReducedMotion()
  return (
    <motion.h2
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: DURATION.section, ease: EASE }}
      className={`flex items-start gap-3 font-display font-bold uppercase leading-[0.85] tracking-[-0.05em] ${size} ${className}`}
    >
      {children}
      {count !== undefined && (
        <span className="mt-[0.2em] font-mono text-[clamp(0.75rem,1.2vw,1rem)] font-normal tracking-normal text-accent-text">
          ({String(count).padStart(2, '0')})
        </span>
      )}
    </motion.h2>
  )
}
