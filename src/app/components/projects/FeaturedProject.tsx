import { useRef, type PointerEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { Project, ProjectSlug } from '../../data/projects'
import { useTranslations } from '../../i18n/translations'
import { EASE, useFinePointer, usePrefersReducedMotion } from '../../motion'
import { ProjectCover } from './ProjectCover'
import { Metrics, ProjectLinks, StackChips } from './parts'

const TILT = 6 // grados máximos en cada eje
const SPRING = { stiffness: 170, damping: 22, mass: 0.6 }

interface FeaturedProjectProps {
  project: Project
  onOpen: (slug: ProjectSlug) => void
}

/**
 * Proyecto destacado a ancho completo. Con puntero fino y sin movimiento reducido, la portada
 * se inclina (±6°) siguiendo el puntero y sus capas se desplazan a distinta profundidad.
 */
export function FeaturedProject({ project, onOpen }: FeaturedProjectProps) {
  const t = useTranslations()
  const text = t.projectItems[project.slug]
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  const interactive = fine && !reduced
  const headingId = `project-${project.slug}-title`
  const ctaRef = useRef<HTMLButtonElement>(null)
  // Clic en la portada: el foco pasa a «Ver detalle» para que vuelva a él al cerrar.
  const openFromCover = () => {
    ctaRef.current?.focus({ preventScroll: true })
    onOpen(project.slug)
  }

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, SPRING)
  const sy = useSpring(py, SPRING)
  const rotateY = useTransform(sx, (v) => v * TILT * 2)
  const rotateX = useTransform(sy, (v) => v * -TILT * 2)
  // El brillo mide el doble que la portada: desplazarlo v·50% de sí mismo lo centra en el puntero.
  const glareX = useTransform(sx, (v) => `${v * 50}%`)
  const glareY = useTransform(sy, (v) => `${v * 50}%`)
  const glareOpacity = useSpring(0, SPRING)
  const glare = useMotionTemplate`translate(${glareX}, ${glareY})`

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const onPointerLeave = () => {
    px.set(0)
    py.set(0)
    glareOpacity.set(0)
  }

  return (
    <motion.article
      aria-labelledby={headingId}
      data-featured="true"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="grid gap-2 rounded-[2rem] border border-line bg-surface p-2 sm:p-3 lg:grid-cols-12 lg:gap-0"
    >
      {/* Portada: perspectiva en el contenedor fijo, inclinación en el hijo. */}
      <div
        className="lg:col-span-7 [perspective:1100px]"
        onPointerMove={interactive ? onPointerMove : undefined}
        onPointerEnter={interactive ? () => glareOpacity.set(1) : undefined}
        onPointerLeave={interactive ? onPointerLeave : undefined}
      >
        <motion.div
          data-tilt={interactive ? 'on' : 'off'}
          data-cursor=""
          onClick={openFromCover}
          style={interactive ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
          className="group relative h-full cursor-pointer overflow-hidden rounded-[1.5rem] border border-line will-change-transform"
        >
          <ProjectCover
            project={project}
            variant="featured"
            heading={{ as: 'h3', id: headingId }}
            pointer={interactive ? { x: sx, y: sy } : undefined}
            className="h-full lg:aspect-auto lg:min-h-[30rem]"
          />
          {interactive && (
            <motion.span
              aria-hidden="true"
              style={{ transform: glare, opacity: glareOpacity }}
              className="pointer-events-none absolute -inset-1/2 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--fg)_9%,transparent),transparent_42%)]"
            />
          )}
        </motion.div>
      </div>

      <div className="flex flex-col gap-6 p-4 sm:p-6 lg:col-span-5 lg:p-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 leading-none text-on-accent">
            <span aria-hidden="true">★</span>
            {t.projects.featured}
          </span>
          <span className="text-fg-muted">{text.role}</span>
        </div>

        <div>
          <p className="text-pretty text-xl leading-snug text-fg sm:text-2xl">{text.tagline}</p>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-fg-muted">{text.summary}</p>
        </div>

        <Metrics project={project} size="lg" />

        <StackChips stack={project.stack} />

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <button
            ref={ctaRef}
            type="button"
            onClick={() => onOpen(project.slug)}
            className="group/cta inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-sm text-on-accent transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.98]"
          >
            {t.projects.viewDetail}
            <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover/cta:translate-x-0.5">
              →
            </span>
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  )
}

