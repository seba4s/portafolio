import { createContext, useContext } from 'react'
import type Lenis from 'lenis'

export interface SmoothScrollValue {
  lenis: Lenis | null
}

export const SmoothScrollContext = createContext<SmoothScrollValue>({ lenis: null })

export function useSmoothScroll(): SmoothScrollValue {
  return useContext(SmoothScrollContext)
}

/** Instancia activa, para helpers fuera de React (scrollToSection). */
export const lenisRef: { current: Lenis | null } = { current: null }

export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisRef.current) {
    lenisRef.current.scrollTo(el)
    return
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}
