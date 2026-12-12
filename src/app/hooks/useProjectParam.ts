import { useCallback, useEffect, useRef, useState } from 'react'
import { PROJECTS, type ProjectSlug } from '../data/projects'

const PARAM = 'proyecto'
/** Marca en `history.state` de las entradas creadas por `open`. */
const MARK = '__projectDetail'

const SLUGS = new Set<string>(PROJECTS.map((p) => p.slug))

function isSlug(value: string | null): value is ProjectSlug {
  return value !== null && SLUGS.has(value)
}

function readSlug(): ProjectSlug | null {
  const value = new URLSearchParams(window.location.search).get(PARAM)
  return isSlug(value) ? value : null
}

/** URL actual con `proyecto` fijado a `slug` o eliminado (conserva otros parámetros y el hash). */
function urlWith(slug: ProjectSlug | null): string {
  const params = new URLSearchParams(window.location.search)
  if (slug) params.set(PARAM, slug)
  else params.delete(PARAM)
  const search = params.toString()
  return `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
}

function currentState(): Record<string, unknown> {
  const state: unknown = window.history.state
  return state && typeof state === 'object' ? (state as Record<string, unknown>) : {}
}

/**
 * Proyecto abierto en la vista de detalle, sincronizado con `?proyecto=<slug>`.
 * `open` crea una entrada de historial (Atrás cierra); `close` vuelve atrás si la entrada
 * la creó `open` y, si no (enlace directo), reemplaza la URL sin el parámetro.
 */
export function useProjectParam(): {
  slug: ProjectSlug | null
  open(slug: ProjectSlug): void
  close(): void
} {
  const [slug, setSlug] = useState<ProjectSlug | null>(() =>
    typeof window === 'undefined' ? null : readSlug(),
  )
  // `history.back()` es asíncrono: evita un segundo retroceso antes de que llegue el popstate.
  const goingBack = useRef(false)

  useEffect(() => {
    // Slug desconocido o vacío: se limpia sin crear entrada.
    if (new URLSearchParams(window.location.search).has(PARAM) && readSlug() === null) {
      window.history.replaceState(window.history.state, '', urlWith(null))
    }
    // Tras recargar con el detalle abierto, la entrada conserva la marca de `open`, pero ya no hay
    // una entrada anterior de esta página a la que volver: se quita para que `close` reemplace la URL.
    if (readSlug() !== null && currentState()[MARK] === true) {
      const { [MARK]: _mark, ...rest } = currentState()
      window.history.replaceState(rest, '', window.location.href)
    }
    const onPopState = () => {
      goingBack.current = false
      setSlug(readSlug())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const open = useCallback((next: ProjectSlug) => {
    if (goingBack.current) return
    if (readSlug() !== next) {
      window.history.pushState({ ...currentState(), [MARK]: true }, '', urlWith(next))
    }
    setSlug(next)
  }, [])

  const close = useCallback(() => {
    setSlug(null)
    if (goingBack.current || readSlug() === null) return
    if (currentState()[MARK] === true) {
      goingBack.current = true
      window.history.back()
    } else {
      window.history.replaceState(window.history.state, '', urlWith(null))
    }
  }, [])

  return { slug, open, close }
}
