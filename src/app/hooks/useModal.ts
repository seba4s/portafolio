import { useCallback, useEffect, type KeyboardEvent, type RefObject } from 'react'
import { useSmoothScroll } from '../motion'

const FOCUSABLE = 'a[href], button:not([disabled])'

/**
 * Comportamiento común de los diálogos modales: mientras `open` es true detiene Lenis
 * (o bloquea el overflow del body), mueve el foco al primer elemento enfocable del
 * contenedor (o al contenedor, que debe tener tabIndex=-1) y lo devuelve al cerrar: al elemento
 * que tenía el foco o, si `returnFocus.current` está fijado al cerrar, a ese elemento.
 * Devuelve el `onKeyDown` del contenedor, que cierra con Escape y atrapa Tab / Shift+Tab.
 */
export function useModal(
  open: boolean,
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
  {
    initialFocus = 'first',
    returnFocus,
  }: { initialFocus?: 'first' | 'container'; returnFocus?: RefObject<HTMLElement | null> } = {},
): (e: KeyboardEvent<HTMLElement>) => void {
  const { lenis } = useSmoothScroll()

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    if (lenis) lenis.stop()
    else document.body.style.overflow = 'hidden'
    return () => {
      if (lenis) lenis.start()
      else document.body.style.overflow = prevOverflow
    }
  }, [open, lenis])

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const container = ref.current
    const target = initialFocus === 'container' ? container : container?.querySelector<HTMLElement>(FOCUSABLE)
    target?.focus({ preventScroll: true })
    return () => {
      const next = returnFocus?.current ?? previous
      if (returnFocus) returnFocus.current = null
      next?.focus({ preventScroll: true })
    }
  }, [open, ref, initialFocus, returnFocus])

  return useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const container = ref.current
      const items = Array.from(container?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
      if (items.length === 0) return
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement
      // Con el foco en el propio contenedor (tabIndex=-1), Shift+Tab saldría del diálogo.
      const onEdge = current === container || !container?.contains(current)
      if (e.shiftKey && (current === first || onEdge)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (current === last || !container?.contains(current))) {
        e.preventDefault()
        first.focus()
      }
    },
    [onClose, ref],
  )
}
