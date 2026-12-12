import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useFinePointer } from './useFinePointer'
import './cursor.css'

const HOVER_SELECTOR = 'a, button, [data-cursor]'
const SIZE = 16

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
      x.set(e.clientX - SIZE / 2)
      y.set(e.clientY - SIZE / 2)
      setHovering(e.target instanceof Element && e.target.closest(HOVER_SELECTOR) !== null)
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('pointermove', onMove)
      root.classList.remove('has-custom-cursor')
    }
  }, [fine, x, y])

  if (!fine) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-accent"
      style={{ x: sx, y: sy, width: SIZE, height: SIZE }}
      animate={{ scale: hovering ? 3 : 1 }}
      transition={{ duration: 0.2 }}
    />
  )
}
