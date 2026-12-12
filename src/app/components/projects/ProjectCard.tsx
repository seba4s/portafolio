import type { MouseEvent } from 'react'
import { motion } from 'motion/react'
import type { Project, ProjectSlug } from '../../data/projects'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, usePrefersReducedMotion } from '../../motion'
import { ProjectCover } from './ProjectCover'
import { Metrics, ProjectLinks, StackChips } from './parts'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (slug: ProjectSlug) => void
  className?: string
  coverClassName?: string
}

/**
 * Tarjeta de proyecto. El nombre de la portada es el encabezado y contiene el botón que abre
 * el detalle (teclado y lectores de pantalla); con el puntero, cualquier clic en la tarjeta
 * que no caiga en un enlace externo también lo abre.
 */
export function ProjectCard({ project, index, onOpen, className = '', coverClassName = '' }: ProjectCardProps) {
  const t = useTranslations()
  const text = t.projectItems[project.slug]
  const reduced = usePrefersReducedMotion()
  const headingId = `project-${project.slug}-title`

  const onClick = (e: MouseEvent<HTMLElement>) => {
    if ((e.target as Element).closest('a')) return
    // El foco queda en el botón para que vuelva a él al cerrar el detalle.
    e.currentTarget.querySelector<HTMLElement>('[data-card-trigger]')?.focus({ preventScroll: true })
    onOpen(project.slug)
  }

  return (
    <motion.article
      aria-labelledby={headingId}
      data-cursor=""
      onClick={onClick}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: DURATION.section, ease: EASE, delay: (index % 3) * 0.08 }}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface transition-[translate] duration-300 ease-out hover:-translate-y-1 has-[[data-card-trigger]:focus-visible]:outline-2 has-[[data-card-trigger]:focus-visible]:outline-offset-4 has-[[data-card-trigger]:focus-visible]:outline-accent ${className}`}
    >
      {/* Al pasar el puntero: la tarjeta sube (`translate`, compatible con el transform de motion) y aparece un filo lima (opacidad). */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 ring-1 ring-inset ring-accent transition-opacity duration-300 ease-out group-hover:opacity-100"
      />
      <div className="relative border-b border-line">
        <ProjectCover
          project={project}
          className={coverClassName}
          heading={{
            as: 'h3',
            id: headingId,
            children: (
              <button type="button" data-card-trigger="" className="text-left uppercase [font:inherit] focus-visible:outline-none">
                {project.name}
              </button>
            ),
          }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-line bg-surface font-mono text-sm text-fg transition-transform duration-300 ease-out group-hover:rotate-90"
        >
          +
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="text-pretty text-[15px] leading-snug text-fg sm:text-base">{text.tagline}</p>

        <Metrics project={project} />

        <StackChips stack={project.stack} />

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-1">
          <p className="min-w-0 font-mono text-xs leading-snug text-fg-muted">
            <span className="text-fg">{t.projects.role}:</span> {text.role}
          </p>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  )
}
