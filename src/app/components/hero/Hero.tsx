import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useTranslations } from '../../i18n/translations'
import { CONTACT } from '../../data/contact'
import { DURATION, EASE, scrollToSection, usePrefersReducedMotion } from '../../motion'
import { CursorReveal } from './CursorReveal'
import './hero.css'
import sebasJpg from '../../../assets/sebas.jpg'
import sebas600Avif from '../../../assets/optimized/sebas-600.avif'
import sebas1200Avif from '../../../assets/optimized/sebas-1200.avif'
import sebas600Webp from '../../../assets/optimized/sebas-600.webp'
import sebas1200Webp from '../../../assets/optimized/sebas-1200.webp'
import revealJpg from '../../../assets/fotodeperfil2.jpg'
import reveal600Avif from '../../../assets/optimized/fotodeperfil2-600.avif'
import reveal1200Avif from '../../../assets/optimized/fotodeperfil2-1200.avif'
import reveal600Webp from '../../../assets/optimized/fotodeperfil2-600.webp'
import reveal1200Webp from '../../../assets/optimized/fotodeperfil2-1200.webp'

const BASE_SOURCES = [
  { type: 'image/avif', srcSet: `${sebas600Avif} 600w, ${sebas1200Avif} 1200w` },
  { type: 'image/webp', srcSet: `${sebas600Webp} 600w, ${sebas1200Webp} 1200w` },
]
const REVEAL_SOURCES = [
  { type: 'image/avif', srcSet: `${reveal600Avif} 600w, ${reveal1200Avif} 1200w` },
  { type: 'image/webp', srcSet: `${reveal600Webp} 600w, ${reveal1200Webp} 1200w` },
]
// La foto (5:4) se recorta a 4:5 con object-cover: se pinta ~1.56× más ancha que el marco.
const PHOTO_SIZES = '(min-width: 1024px) 780px, 140vw'

function NameLine({
  children,
  x,
  reduced,
  delay,
  className = '',
}: {
  children: ReactNode
  x: MotionValue<string>
  reduced: boolean
  delay: number
  className?: string
}) {
  return (
    <motion.span data-parallax-line="" style={reduced ? undefined : { x }} className={`block ${className}`}>
      {/* Recorte solo vertical: la línea sube desde abajo sin cortar el ancho; el padding protege la tilde. */}
      <span className="-mt-[0.2em] block overflow-y-clip pt-[0.2em]">
        <motion.span
          className="block"
          initial={reduced ? { opacity: 0 } : { y: '105%' }}
          animate={reduced ? { opacity: 1 } : { y: '0%' }}
          transition={{ duration: DURATION.section, ease: EASE, delay }}
        >
          {children}
        </motion.span>
      </span>
    </motion.span>
  )
}

export function Hero() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const firstX = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const secondX = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const fadeUp = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: reduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: DURATION.section, ease: EASE, delay },
  })

  const pill =
    'group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 font-mono text-[13px] transition-transform duration-200 ease-out hover:scale-[1.03] active:scale-[0.98] sm:flex-none sm:px-6 sm:text-sm'

  return (
    <div
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-clip bg-bg px-6 pb-8 pt-28 text-fg md:px-10"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <h1
            className="font-display font-bold uppercase leading-[0.94] tracking-[-0.045em]"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 11rem)' }}
          >
            <NameLine x={firstX} reduced={reduced} delay={0.05}>
              Sebastián
            </NameLine>{' '}
            <NameLine x={secondX} reduced={reduced} delay={0.15} className="text-accent-text">
              López
            </NameLine>
          </h1>

          <motion.p {...fadeUp(0.3)} className="mt-8 max-w-2xl font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-fg-muted sm:text-sm">
            {t.hero.role}
          </motion.p>
          <motion.p {...fadeUp(0.38)} className="mt-4 max-w-md text-pretty text-lg leading-snug text-fg sm:text-xl">
            {t.hero.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.46)} className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="#proyectos"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('proyectos')
              }}
              className={`${pill} bg-accent text-on-accent`}
            >
              {t.hero.ctaProjects}
              <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a href={CONTACT.cvPath} download className={`${pill} border border-line text-fg hover:border-fg-muted`}>
              {t.hero.ctaCv}
              <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
          </motion.div>
        </div>

        <motion.div
          style={reduced ? undefined : { y: photoY }}
          className="relative lg:col-span-5 lg:justify-self-end"
        >
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <CursorReveal
              base={sebasJpg}
              reveal={revealJpg}
              alt="Sebastián López"
              baseSources={BASE_SOURCES}
              revealSources={REVEAL_SOURCES}
              sizes={PHOTO_SIZES}
              width={1200}
              height={960}
              className="aspect-[4/5] w-full rounded-[2rem] border border-line bg-surface lg:h-[min(52svh,480px)] lg:w-auto xl:h-[min(68svh,640px)]"
              baseClassName="object-[22%_50%]"
              revealClassName="origin-[50%_45%] scale-[1.2] object-[50%_50%]"
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        {...fadeUp(0.6)}
        href="#sobre-mi"
        onClick={(e) => {
          e.preventDefault()
          scrollToSection('sobre-mi')
        }}
        className="mx-auto mt-10 flex w-full max-w-[1440px] items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-fg-muted transition-colors duration-200 hover:text-fg"
      >
        <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-line">
          <span className={`absolute inset-x-0 top-0 h-1/2 bg-accent ${reduced ? '' : 'animate-[hero-scroll-hint_1.8s_ease-in-out_infinite]'}`} />
        </span>
        {t.hero.scrollHint}
      </motion.a>
    </div>
  )
}
