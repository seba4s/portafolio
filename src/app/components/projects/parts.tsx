import { PROJECTS, type Project } from '../../data/projects'
import { useTranslations } from '../../i18n/translations'

type Translations = ReturnType<typeof useTranslations>

/** Resuelve una ruta con puntos (p. ej. 'projectMetrics.tests') en las traducciones; si no existe devuelve la ruta. */
export function resolveText(dict: Translations, path: string): string {
  const value = path
    .split('.')
    .reduce<unknown>(
      (node, key) => (node !== null && typeof node === 'object' ? (node as Record<string, unknown>)[key] : undefined),
      dict,
    )
  return typeof value === 'string' ? value : path
}

/** Número de dorsal del proyecto: '01'…'06'. */
export function projectNumber(project: Project): string {
  return String(PROJECTS.indexOf(project) + 1).padStart(2, '0')
}

export const PROJECT_TOTAL = String(PROJECTS.length).padStart(2, '0')

export function Metrics({ project, size = 'md' }: { project: Project; size?: 'md' | 'lg' }) {
  const t = useTranslations()
  if (project.metrics.length === 0) return null
  const big = size === 'lg'
  return (
    <dl className={`grid grid-cols-3 border-y border-line ${big ? 'py-5' : 'py-4'}`}>
      {project.metrics.map((metric) => {
        const label = resolveText(t, metric.labelKey)
        return (
          <div key={metric.labelKey} className="flex min-w-0 flex-col justify-end gap-1 border-l border-line pl-3 first:border-l-0 first:pl-0">
            {metric.value ? (
              <>
                <dt className="order-2 font-mono text-[11px] leading-snug text-fg-muted">{label}</dt>
                <dd
                  className={`order-1 font-mono font-medium leading-none tracking-tight text-fg ${
                    big ? 'text-[clamp(1.75rem,3.2vw,2.75rem)]' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {metric.value}
                </dd>
              </>
            ) : (
              <dd className="font-mono text-[13px] leading-tight text-fg">{label}</dd>
            )}
          </div>
        )
      })}
    </dl>
  )
}

export function StackChips({ stack, className = '' }: { stack: string[]; className?: string }) {
  const t = useTranslations()
  return (
    <ul aria-label={t.projects.stack} className={`flex flex-wrap gap-1.5 ${className}`}>
      {stack.map((tech) => (
        <li key={tech} className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] leading-none text-fg-muted">
          {tech}
        </li>
      ))}
    </ul>
  )
}

const linkClass =
  'group/link relative z-10 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-xs text-fg transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0'

function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover/link:-translate-y-px group-hover/link:translate-x-px">
      ↗
    </span>
  )
}

/** Enlaces externos del proyecto o, si no tiene, el texto `projects.noLinks`. */
export function ProjectLinks({ project, className = '' }: { project: Project; className?: string }) {
  const t = useTranslations()
  const { repo, demo } = project.links
  if (!repo && !demo) {
    return <p className={`font-mono text-xs text-fg-muted ${className}`}>{t.projects.noLinks}</p>
  }
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {repo && (
        <a href={repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {t.projects.repo}
          <Arrow />
        </a>
      )}
      {demo && (
        <a href={demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {t.projects.demo}
          <Arrow />
        </a>
      )}
    </div>
  )
}
