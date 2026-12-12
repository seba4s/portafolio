import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { EASE, usePrefersReducedMotion } from '../../motion'

const DURATION_S = 1.2

/**
 * Cuenta de 0 a `to` en 1.2 s la primera vez que entra en pantalla. Con movimiento reducido
 * muestra el valor final de inmediato.
 *
 * El valor final siempre está en el DOM (transparente, leído por lectores de pantalla) y reserva
 * el ancho, así el contador animado (aria-hidden, superpuesto) no provoca saltos de maquetación.
 */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (reduced || !inView) return
    const controls = animate(0, to, {
      duration: DURATION_S,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduced, to])

  if (reduced) {
    return (
      <span>
        {to}
        {suffix}
      </span>
    )
  }

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      <span className="opacity-0">
        {to}
        {suffix}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {value}
        {suffix}
      </span>
    </span>
  )
}
