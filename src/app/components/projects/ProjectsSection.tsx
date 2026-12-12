import { motion } from 'motion/react'
import { PROJECTS } from '../../data/projects'
import { useProjectParam } from '../../hooks/useProjectParam'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, usePrefersReducedMotion } from '../../motion'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'
import { ProjectDetail } from './ProjectDetail'
import { PROJECT_TOTAL } from './parts'

const FEATURED = PROJECTS.find((p) => p.featured) ?? PROJECTS[0]
const REST = PROJECTS.filter((p) => p !== FEATURED)

// Rejilla de 6 columnas en escritorio: 3 tarjetas arriba (2 col c/u) y 2 abajo (3 col c/u);
// en tablet, 2 columnas con la última a ancho completo si queda sola. Las tarjetas anchas
// usan una portada más apaisada para no crecer en alto.
function layoutFor(index: number, total: number): { span: string; cover: string } {
  const rest = total % 3
  const inLastRow = rest !== 0 && index >= total - rest
  const lone = total % 2 === 1 && index === total - 1
  const span = [!inLastRow ? 'lg:col-span-2' : rest === 2 ? 'lg:col-span-3' : 'lg:col-span-6', lone ? 'md:col-span-2' : '']
  const cover = [lone ? 'md:aspect-[21/9]' : '', inLastRow ? 'lg:aspect-[2/1]' : 'lg:aspect-[16/10]']
  return { span: span.join(' '), cover: cover.join(' ') }
}

export function ProjectsSection() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const { slug, open, close } = useProjectParam()
  const current = PROJECTS.find((p) => p.slug === slug) ?? null

  return (
    <div className="bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 md:gap-16">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: DURATION.section, ease: EASE }}
            className="flex items-start gap-3 font-display text-[clamp(3rem,10vw,8.5rem)] font-bold uppercase leading-[0.85] tracking-[-0.05em]"
          >
            {t.projects.title}
            <span className="mt-[0.2em] font-mono text-[clamp(0.75rem,1.2vw,1rem)] font-normal tracking-normal text-accent-text">
              ({PROJECT_TOTAL})
            </span>
          </motion.h2>
          <p className="max-w-sm text-pretty text-lg leading-snug text-fg-muted md:pb-3 md:text-right">{t.projects.subtitle}</p>
        </header>

        <FeaturedProject project={FEATURED} onOpen={open} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {REST.map((project, i) => {
            const layout = layoutFor(i, REST.length)
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                onOpen={open}
                className={layout.span}
                coverClassName={layout.cover}
              />
            )
          })}
        </div>
      </div>

      <ProjectDetail project={current} onClose={close} />
    </div>
  )
}
