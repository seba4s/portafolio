import type { ReactNode } from 'react'
import { motion, useMotionValue, useTransform, type MotionValue } from 'motion/react'
import type { Project, ProjectSlug } from '../../data/projects'
import { PROJECT_TOTAL, projectNumber } from './parts'
import './projects.css'

/** Posición normalizada del puntero (-0.5…0.5) para el parallax interno de la portada. */
export interface CoverPointer {
  x: MotionValue<number>
  y: MotionValue<number>
}

interface ProjectCoverProps {
  project: Project
  /** Tamaño del título: 'featured' y 'detail' son más grandes. */
  variant?: 'card' | 'featured' | 'detail'
  /** Si se indica, el nombre de la portada es el encabezado (accesible) de la tarjeta o del diálogo. */
  heading?: { as: 'h2' | 'h3'; id: string; children?: ReactNode }
  /** Muestra el dorsal «N°01 / 06». */
  showNumber?: boolean
  pointer?: CoverPointer
  className?: string
}

// Las figuras usan `currentColor` (= cover.accent) para el acento y `text-fg` con opacidad
// baja para el trazo, así funcionan en tema claro y oscuro sin colores sueltos.
// Todas caben en y ∈ [12, 160] del viewBox 400×250: la franja inferior es del título.
const LINE = { stroke: 'currentColor', fill: 'none', vectorEffect: 'non-scaling-stroke' } as const

function CalendarPattern() {
  const booked = new Set([2, 3, 8, 11, 12, 16, 19, 22, 23, 26, 30, 33])
  const cells = Array.from({ length: 35 }, (_, i) => i)
  const cell = (i: number) => ({ x: 9 + (i % 7) * 22.4, y: 30 + Math.floor(i / 7) * 23.4 })
  const selected = cell(19)
  return (
    <g>
      {/* Recordatorios por WhatsApp: 24 h y 1 h antes del turno. */}
      {[
        { y: 46, label: '24 h' },
        { y: 82, label: '1 h' },
      ].map(({ y, label }) => (
        <g key={label}>
          <rect x={112} y={y} width={82} height={26} rx={13} className="text-fg" opacity={0.28} {...LINE} />
          <circle cx={126} cy={y + 13} r={5} fill="currentColor" />
          <text x={138} y={y + 17} className="fill-fg font-mono" fontSize={11}>
            {label}
          </text>
          <line x1={194} y1={y + 13} x2={212} y2={y + 13} className="text-fg" opacity={0.2} {...LINE} strokeDasharray="2 3" />
        </g>
      ))}
      <g transform="translate(212 18)">
        <g className="text-fg" opacity={0.22}>
          <rect x={0} y={0} width={168} height={146} rx={10} {...LINE} />
          <line x1={0} y1={22} x2={168} y2={22} {...LINE} />
        </g>
        {/* Anillas del calendario */}
        <rect x={40} y={-6} width={5} height={13} rx={2.5} fill="currentColor" />
        <rect x={123} y={-6} width={5} height={13} rx={2.5} fill="currentColor" />
        {cells.map((i) => {
          const { x, y } = cell(i)
          return booked.has(i) ? (
            <rect key={i} x={x} y={y} width={16.5} height={17.5} rx={3.5} fill="currentColor" opacity={i === 19 ? 1 : 0.82} />
          ) : (
            <rect key={i} x={x} y={y} width={16.5} height={17.5} rx={3.5} className="text-fg" opacity={0.16} {...LINE} />
          )
        })}
        {/* Turno seleccionado */}
        <rect x={selected.x - 3} y={selected.y - 3} width={22.5} height={23.5} rx={5.5} {...LINE} strokeWidth={1.5} />
      </g>
    </g>
  )
}

function BubblesPattern() {
  return (
    <g>
      <g className="text-fg" opacity={0.28}>
        <path d="M180 16h112a12 12 0 0 1 12 12v12a12 12 0 0 1-12 12H194l-14 10V28a12 12 0 0 1 12-12z" {...LINE} />
      </g>
      <path d="M256 66h112a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-10v12l-14-12h-88a12 12 0 0 1-12-12V78a12 12 0 0 1 12-12z" fill="currentColor" />
      <g className="text-fg" opacity={0.28}>
        <rect x={180} y={122} width={86} height={34} rx={17} {...LINE} />
      </g>
      {/* «está escribiendo…» */}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={204 + i * 19}
          cy={139}
          r={4.5}
          fill="currentColor"
          className="project-cover-typing"
          style={{ animationDelay: `${i * 160}ms` }}
        />
      ))}
    </g>
  )
}

function PulsePattern() {
  const base = 92
  const beat = (x: number) =>
    `L${x} ${base} L${x + 8} ${base} L${x + 14} ${base - 14} L${x + 22} ${base + 34} L${x + 32} ${base - 56} L${x + 42} ${base + 52} L${x + 50} ${base} L${x + 58} ${base + 7} L${x + 66} ${base}`
  const d = `M-4 ${base} ${beat(118)} ${beat(212)} ${beat(306)} L404 ${base}`
  return (
    <g>
      <g className="text-fg" opacity={0.1}>
        {[32, 62, 92, 122, 152].map((y) => (
          <line key={y} x1={0} y1={y} x2={400} y2={y} {...LINE} />
        ))}
      </g>
      <path d={d} {...LINE} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={386} cy={base} r={4.5} fill="currentColor" />
      <circle cx={386} cy={base} r={4.5} fill="currentColor" className="project-cover-ping" />
    </g>
  )
}

const SPRITE = [
  '....XX....',
  '...XXXX...',
  '...X..X...',
  '...XXXX...',
  '....XX....',
  '.XXXXXXXX.',
  'X.XXXXXX.X',
  'X.XXXXXX.X',
  '..XXXXXX..',
  '..XX..XX..',
  '..XX..XX..',
  '.XXX..XXX.',
]

function PixelsPattern() {
  const size = 12
  const ox = 264
  const oy = 14
  // Datos dispersos que «se desintegran» hacia la izquierda.
  const scatter = [
    [238, 52, 0.7], [216, 76, 0.5], [226, 112, 0.6], [198, 40, 0.35], [192, 100, 0.4],
    [172, 64, 0.25], [162, 124, 0.2], [206, 140, 0.45], [148, 88, 0.15], [184, 150, 0.3],
  ] as const
  return (
    <g>
      {SPRITE.flatMap((row, r) =>
        [...row].map((cell, c) =>
          cell === 'X' ? <rect key={`${r}-${c}`} x={ox + c * size} y={oy + r * size} width={size - 2} height={size - 2} fill="currentColor" /> : null,
        ),
      )}
      {scatter.map(([x, y, o]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={10} height={10} fill="currentColor" opacity={o} />
      ))}
    </g>
  )
}

function NetworkPattern() {
  const cx = 300
  const cy = 88
  const r = 58
  const nodes = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
  })
  const towers = nodes.map(([x, y]) => [cx + (x - cx) * 1.3, cy + (y - cy) * 1.3] as const)
  return (
    <g>
      <g className="text-fg" opacity={0.26}>
        {nodes.map(([x, y], i) => (
          <line key={i} x1={x} y1={y} x2={towers[i][0]} y2={towers[i][1]} {...LINE} strokeDasharray="3 4" />
        ))}
        {towers.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.5} {...LINE} />
        ))}
      </g>
      <polygon points={nodes.map(([x, y]) => `${x},${y}`).join(' ')} {...LINE} strokeWidth={2} />
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={10} className="text-surface" fill="currentColor" />
          <circle cx={x} cy={y} r={10} {...LINE} strokeWidth={2} />
          <circle cx={x} cy={y} r={4} fill="currentColor" />
        </g>
      ))}
    </g>
  )
}

const PATTERNS: Partial<Record<ProjectSlug, () => ReactNode>> = {
  clinican: CalendarPattern,
  streamchat: BubblesPattern,
  pulso: PulsePattern,
  codex: PixelsPattern,
  kuntur: NetworkPattern,
}

const TITLE_SIZE = {
  card: 'text-[min(13cqw,5.5rem)]',
  featured: 'text-[min(11cqw,7rem)]',
  detail: 'text-[min(10cqw,6rem)]',
} as const

function NumberPlate({ project, onImage = false }: { project: Project; onImage?: boolean }) {
  return (
    <div className="absolute left-[max(1rem,4cqw)] top-[max(1rem,4cqw)] z-10 flex items-center gap-2 font-mono text-[11px] leading-none">
      <span className="rounded-full bg-accent px-2.5 py-1 text-on-accent">N°{projectNumber(project)}</span>
      {!onImage && <span className="text-fg-muted">/ {PROJECT_TOTAL}</span>}
    </div>
  )
}

/**
 * Portada del proyecto: la imagen si existe (tamaño fijado por aspect-ratio) o una portada
 * diseñada con el nombre y un patrón del dominio en el color `cover.accent`.
 */
export function ProjectCover({ project, variant = 'card', heading, showNumber = true, pointer, className = '' }: ProjectCoverProps) {
  const zero = useMotionValue(0)
  const px = pointer?.x ?? zero
  const py = pointer?.y ?? zero
  // Capas a distinta profundidad: el patrón se aleja, el título se acerca.
  const patternX = useTransform(px, (v) => v * -26)
  const patternY = useTransform(py, (v) => v * -18)
  const titleX = useTransform(px, (v) => v * 14)
  const titleY = useTransform(py, (v) => v * 10)

  const frame = `@container relative isolate aspect-[16/10] w-full overflow-hidden bg-surface ${className}`
  const titleClass = `font-display font-bold uppercase leading-[0.85] tracking-[-0.04em] text-fg ${TITLE_SIZE[variant]}`
  const Heading = heading?.as ?? 'p'
  const title = (
    <Heading id={heading?.id} aria-hidden={heading ? undefined : true} className={titleClass}>
      {heading?.children ?? project.name}
    </Heading>
  )

  if (project.cover.image) {
    return (
      <div className={frame}>
        <img
          src={project.cover.image}
          alt=""
          loading="lazy"
          decoding="async"
          width={512}
          height={512}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {showNumber && <NumberPlate project={project} onImage />}
        {/* Degradado de tokens para que el nombre se lea sobre la captura. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-bg via-bg/70 to-transparent" />
        <div className="absolute bottom-[max(0.75rem,4cqw)] left-[max(1rem,4cqw)] right-[max(1rem,4cqw)]">{title}</div>
      </div>
    )
  }

  const Pattern = PATTERNS[project.slug]
  return (
    <div className={`${frame} project-cover`} style={{ color: project.cover.accent }}>
      <motion.div aria-hidden="true" className="absolute inset-0" style={pointer ? { x: patternX, y: patternY } : undefined}>
        <svg
          viewBox="0 0 400 250"
          preserveAspectRatio="xMaxYMid meet"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        >
          {Pattern ? <Pattern /> : null}
        </svg>
      </motion.div>
      {showNumber && <NumberPlate project={project} />}
      <motion.div
        style={pointer ? { x: titleX, y: titleY } : undefined}
        className="absolute bottom-[max(0.75rem,4cqw)] left-[max(1rem,4cqw)] right-[max(1rem,4cqw)]"
      >
        {title}
      </motion.div>
    </div>
  )
}
