import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useFinePointer } from './useFinePointer'
import { DURATION, EASE } from './constants'
import './cursor.css'

const HOVER_SELECTOR = 'a, button, [data-cursor]'
const DOT = 12
/** Diámetro del anillo en hover: rodea el objetivo sin taparlo (relleno transparente). */
const RING = 44

/**
 * Cursor propio (solo con `(pointer: fine)`): punto lima que, sobre un objetivo interactivo,
 * se convierte en un anillo de borde lima con relleno transparente para no ocultar lo que hay debajo.
 */
export function CustomCursor() {
  const fine = useFinePointer()
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (!fine) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHovering(e.target instanceof Element && e.target.closest(HOVER_SELECTOR) !== null)
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.classList.remove('has-custom-cursor')
    }
  }, [fine, x, y])

  if (!fine) return null

  const transition = { duration: DURATION.micro, ease: EASE }

  return (
    <motion.div
      aria-hidden="true"
      data-cursor-state={hovering ? 'ring' : 'dot'}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ x: sx, y: sy }}
    >
      {/* Borde oscuro fino: el punto lima sigue visible sobre el fondo claro. */}
      <motion.span
        data-cursor-dot
        className="absolute rounded-full border border-on-accent/40 bg-accent"
        style={{ width: DOT, height: DOT, left: -DOT / 2, top: -DOT / 2 }}
        animate={{ scale: hovering ? 0 : 1, opacity: hovering ? 0 : 1 }}
        transition={transition}
      />
      <motion.span
        data-cursor-ring
        className="absolute rounded-full border-[1.5px] border-accent-text bg-transparent"
        style={{ width: RING, height: RING, left: -RING / 2, top: -RING / 2 }}
        initial={false}
        animate={{ scale: hovering ? 1 : DOT / RING, opacity: hovering ? 1 : 0 }}
        transition={transition}
      />
    </motion.div>
  )
}
