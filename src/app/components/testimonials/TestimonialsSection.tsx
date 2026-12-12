import { useId } from 'react'
import { motion } from 'motion/react'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, usePrefersReducedMotion } from '../../motion'
import { LONG_TITLE_SIZE, SectionTitle } from '../SectionTitle'

const PEOPLE = [
  { name: 'Miguel Angel Mendoza Jaramillo', n: 1 },
  { name: 'Angela Liliana Benavides Castillo', n: 2 },
  { name: 'Juan Pablo Gallardo Rojas', n: 3 },
] as const

/**
 * Desde lg, tarjetas apiladas y algo rotadas (como fichas sobre la mesa) que se enderezan y
 * suben al pasar el puntero o al enfocarlas. En móvil y tablet, lista vertical sin rotación.
 * La del medio va en lima para romper el ritmo.
 */
const LAYOUT = [
  { tilt: 'lg:-rotate-[3deg]', offset: 'lg:mt-6' },
  { tilt: 'lg:rotate-[2deg]', offset: 'lg:mt-16' },
  { tilt: 'lg:-rotate-[1.5deg]', offset: 'lg:mt-2' },
] as const

function initials(name: string): string {
  const [first, second] = name.split(' ')
  return `${first[0]}${second?.[0] ?? ''}`
}

export function TestimonialsSection() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()
  const baseId = useId()

  return (
    <div className="overflow-x-clip bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 md:gap-16">
        {/* Título largo: en fila solo desde lg; a 768 px el subtítulo quedaba en una columna de 4 líneas. */}
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle count={PEOPLE.length} size={LONG_TITLE_SIZE}>
            {t.testimonials.title}
          </SectionTitle>
          <p className="max-w-sm text-pretty text-lg leading-snug text-fg-muted lg:pb-3 lg:text-right">
            {t.testimonials.subtitle}
          </p>
        </header>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-0 lg:px-4">
          {PEOPLE.map((person, i) => {
            const nameId = `${baseId}-name-${i}`
            const accent = i === 1
            const role = t.testimonials[`role${person.n}`]
            const text = t.testimonials[`text${person.n}`]
            return (
              <motion.div
                key={person.name}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: DURATION.section, ease: EASE, delay: reduced ? 0 : i * 0.08 }}
                className={`relative lg:-mx-3 lg:flex-1 lg:hover:z-10 lg:focus-within:z-10 ${LAYOUT[i].offset}`}
              >
                <figure
                  tabIndex={0}
                  aria-labelledby={nameId}
                  className={`flex h-full flex-col gap-8 rounded-[1.5rem] border p-7 transition-transform duration-300 ease-out motion-reduce:transition-none md:p-9 lg:hover:-translate-y-2 lg:hover:rotate-0 lg:focus-visible:-translate-y-2 lg:focus-visible:rotate-0 ${LAYOUT[i].tilt} ${
                    accent
                      ? 'border-transparent bg-accent text-on-accent lg:shadow-[0_24px_48px_-24px_var(--bg)]'
                      : 'border-line bg-surface text-fg lg:shadow-[0_24px_48px_-24px_var(--bg)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`-mb-4 block h-10 font-display text-[5rem] font-bold leading-[0.9] ${accent ? 'text-on-accent' : 'text-accent-text'}`}
                  >
                    “
                  </span>
                  <blockquote className="text-pretty text-base leading-relaxed md:text-[1.0625rem]">
                    <p>{text}</p>
                  </blockquote>
                  <figcaption
                    className={`mt-auto flex items-center gap-4 border-t pt-6 ${accent ? 'border-on-accent/20' : 'border-line'}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-12 shrink-0 place-items-center rounded-full font-mono text-sm font-medium ${
                        accent ? 'bg-on-accent text-accent' : 'bg-accent text-on-accent'
                      }`}
                    >
                      {initials(person.name)}
                    </span>
                    <span className="min-w-0">
                      <span id={nameId} className="block font-display text-lg font-bold leading-tight tracking-[-0.01em]">
                        {person.name}
                      </span>
                      <span className={`mt-1 block font-mono text-xs leading-snug ${accent ? 'text-on-accent/75' : 'text-fg-muted'}`}>
                        {role}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
