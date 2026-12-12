import { useEffect, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import { SmoothScrollContext, lenisRef } from './smooth-scroll-context'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion()
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ autoRaf: false })
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time)
      frame = requestAnimationFrame(loop)
    })
    lenisRef.current = instance
    setLenis(instance)
    return () => {
      cancelAnimationFrame(frame)
      instance.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [reduced])

  return <SmoothScrollContext.Provider value={{ lenis }}>{children}</SmoothScrollContext.Provider>
}
