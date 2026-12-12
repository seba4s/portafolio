import { useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { useInView } from 'motion/react'
import { useFinePointer, usePrefersReducedMotion } from '../../motion'
import './cursor-reveal.css'

export interface ImageSource {
  type: string
  srcSet: string
}

export interface CursorRevealProps {
  /** Foto visible (fallback JPG). */
  base: string
  /** Foto que aparece dentro del círculo (fallback JPG). */
  reveal: string
  /** Texto alternativo de la foto base; la de reveal es decorativa. */
  alt: string
  /** Radio del círculo en px. */
  radius?: number
  baseSources?: ImageSource[]
  revealSources?: ImageSource[]
  sizes?: string
  /** Tamaño intrínseco de las imágenes (evita CLS). */
  width?: number
  height?: number
  className?: string
  baseClassName?: string
  revealClassName?: string
}

type Mode = 'pointer' | 'auto' | 'static'

// React 18 no conoce `fetchPriority`; el atributo en minúsculas pasa tal cual al DOM.
const HIGH_PRIORITY = { fetchpriority: 'high' } as Record<string, string>
const LOW_PRIORITY = { fetchpriority: 'low' } as Record<string, string>

export function CursorReveal({
  base,
  reveal,
  alt,
  radius = 140,
  baseSources = [],
  revealSources = [],
  sizes,
  width,
  height,
  className = '',
  baseClassName = '',
  revealClassName = '',
}: CursorRevealProps) {
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  const mode: Mode = reduced ? 'static' : fine ? 'pointer' : 'auto'

  const rootRef = useRef<HTMLDivElement>(null)
  const inView = useInView(rootRef, { margin: '100px' })
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0, activate: false })

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Lectura del rect y escritura de --x/--y en el mismo frame, sin re-render de React.
  const flush = () => {
    frame.current = 0
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--x', `${pointer.current.x - rect.left}px`)
    el.style.setProperty('--y', `${pointer.current.y - rect.top}px`)
    if (pointer.current.activate) {
      pointer.current.activate = false
      el.dataset.active = 'true'
    }
  }

  const track = (e: ReactPointerEvent<HTMLDivElement>, activate = false) => {
    if (mode !== 'pointer') return
    pointer.current.x = e.clientX
    pointer.current.y = e.clientY
    if (activate) pointer.current.activate = true
    if (!frame.current) frame.current = requestAnimationFrame(flush)
  }

  const leave = () => {
    if (mode !== 'pointer' || !rootRef.current) return
    pointer.current.activate = false
    rootRef.current.dataset.active = 'false'
  }

  const imgClass = 'absolute inset-0 h-full w-full object-cover'

  return (
    <div
      ref={rootRef}
      data-cursor-reveal=""
      data-mode={mode}
      data-playing={mode === 'auto' && inView ? 'true' : 'false'}
      className={`cursor-reveal relative overflow-hidden ${className}`}
      style={{ '--reveal-radius': `${radius}px` } as CSSProperties}
      onPointerEnter={(e) => track(e, true)}
      onPointerMove={(e) => track(e, true)}
      onPointerLeave={leave}
    >
      <picture>
        {baseSources.map((s) => (
          <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
        ))}
        <img
          src={base}
          alt={alt}
          width={width}
          height={height}
          {...HIGH_PRIORITY}
          className={`${imgClass} ${baseClassName}`}
        />
      </picture>
      {mode !== 'static' && (
        <>
          <div data-reveal-layer="" data-mode={mode} aria-hidden="true" className="cursor-reveal__layer absolute inset-0">
            <picture>
              {revealSources.map((s) => (
                <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
              ))}
              <img
                src={reveal}
                alt=""
                width={width}
                height={height}
                decoding="async"
                {...LOW_PRIORITY}
                className={`${imgClass} ${revealClassName}`}
              />
            </picture>
          </div>
          <div aria-hidden="true" className="cursor-reveal__ring" />
        </>
      )}
    </div>
  )
}
