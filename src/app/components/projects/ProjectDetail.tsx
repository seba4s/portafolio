import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import type { Project } from '../../data/projects'
import { useTranslations } from '../../i18n/translations'
import { EASE, usePrefersReducedMotion } from '../../motion'
import { useModal } from '../../hooks/useModal'
import { ProjectCover } from './ProjectCover'
import { Metrics, PROJECT_TOTAL, ProjectLinks, StackChips, projectNumber } from './parts'

interface ProjectDetailProps {
  project: Project | null
  onClose: () => void
}

/** Vista de detalle modal; se monta en `body` para no heredar transform/opacidad de la sección. */
export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  if (typeof document === 'undefined') return null
  return createPortal(
    <AnimatePresence>{project && <DetailDialog key={project.slug} project={project} onClose={onClose} />}</AnimatePresence>,
    document.body,
  )
}

/** Separa el prefijo de carpeta ("dominio/: …") para mostrarlo como código. */
function splitFolder(item: string): [string | null, string] {
  const match = /^([\w-]+\/):\s+(.*)$/.exec(item)
  return match ? [match[1], match[2]] : [null, item]
}

function SectionTitle({ children }: { children: string }) {
  return <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">{children}</h3>
}

function DetailDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const t = useTranslations()
  const text = t.projectItems[project.slug]
  const reduced = usePrefersReducedMotion()
  const present = useIsPresent()
  const panelRef = useRef<HTMLDivElement>(null)
  // Al empezar la salida se libera el scroll y vuelve el foco, sin esperar a la animación.
  const onKeyDown = useModal(present, panelRef, onClose, { initialFocus: 'container' })
  const titleId = `project-detail-${project.slug}-title`
  const requestClose = () => {
    if (present) onClose()
  }

  return (
    <div className={`fixed inset-0 z-[70] ${present ? '' : 'pointer-events-none'}`}>
      <motion.div
        data-testid="project-detail-backdrop"
        aria-hidden="true"
        onClick={requestClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="absolute inset-0 bg-bg/85"
      />
      <div className="pointer-events-none absolute inset-0 flex items-end justify-center pt-6 sm:items-center sm:p-6">
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          onKeyDown={present ? onKeyDown : undefined}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 56, scale: 0.98 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.98 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="pointer-events-auto flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-surface text-fg shadow-2xl outline-none sm:max-h-[min(100%,58rem)] sm:rounded-[2rem]"
        >
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-8">
            <p className="flex min-w-0 items-center gap-2 font-mono text-[11px] uppercase leading-none tracking-[0.14em] text-fg-muted">
              <span className="rounded-full bg-accent px-2.5 py-1 text-on-accent">N°{projectNumber(project)}</span>
              <span>/ {PROJECT_TOTAL}</span>
            </p>
            <button
              type="button"
              onClick={requestClose}
              className="group/close inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-fg transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.97]"
            >
              {t.projects.close}
              <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover/close:rotate-90">
                ✕
              </span>
            </button>
          </header>

          <div data-lenis-prevent="" className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="p-3 sm:p-4">
              <div className="overflow-hidden rounded-[1.25rem] border border-line">
                <ProjectCover
                  project={project}
                  variant="detail"
                  showNumber={false}
                  heading={{ as: 'h2', id: titleId }}
                  className="md:aspect-[21/9]"
                />
              </div>
            </div>

            <div className="px-5 pb-10 pt-4 sm:px-8 sm:pb-12">
              <p className="max-w-3xl text-pretty text-lg leading-snug sm:text-xl">{text.tagline}</p>

              {project.metrics.length > 0 && (
                <div className="mt-8">
                  <Metrics project={project} size="lg" />
                </div>
              )}

              <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-12">
                <div className="flex min-w-0 flex-col gap-10">
                  <p className="text-pretty text-base leading-relaxed text-fg sm:text-[17px]">{text.summary}</p>

                  <section className="flex flex-col gap-4">
                    <SectionTitle>{t.projects.highlights}</SectionTitle>
                    <ol className="flex flex-col">
                      {text.highlights.map((item, i) => (
                        <li key={item} className="flex gap-4 border-t border-line py-4 last:border-b">
                          <span aria-hidden="true" className="pt-0.5 font-mono text-xs text-accent-text">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-pretty text-[15px] leading-relaxed text-fg">{item}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  {text.architecture.length > 0 && (
                    <section className="flex flex-col gap-4">
                      <SectionTitle>{t.projects.architecture}</SectionTitle>
                      <ul className="flex flex-col gap-3">
                        {text.architecture.map((item) => {
                          const [folder, rest] = splitFolder(item)
                          return (
                            <li key={item} className="flex gap-3 text-pretty text-[15px] leading-relaxed text-fg-muted">
                              <span aria-hidden="true" className="mt-[0.6em] block size-1.5 shrink-0 rounded-full bg-accent" />
                              <span>
                                {folder && <code className="mr-1.5 font-mono text-[13px] text-fg">{folder}</code>}
                                {rest}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </section>
                  )}
                </div>

                <aside className="flex flex-col gap-8 md:sticky md:top-8 md:self-start md:border-l md:border-line md:pl-8">
                  <div className="flex flex-col gap-2">
                    <SectionTitle>{t.projects.role}</SectionTitle>
                    <p className="text-[15px] leading-snug text-fg">{text.role}</p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <SectionTitle>{t.projects.stack}</SectionTitle>
                    <StackChips stack={project.stack} />
                  </div>
                  <ProjectLinks project={project} />
                </aside>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
