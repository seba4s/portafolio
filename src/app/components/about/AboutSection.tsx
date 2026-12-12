import { PROJECTS } from '../../data/projects'
import { SKILLS } from '../../data/skills'
import { useTranslations } from '../../i18n/translations'
import { SectionTitle } from '../SectionTitle'
import { CountUp } from './CountUp'

/** Única cifra de pruebas atribuible al usuario: las 385 de CLINICAN (proyecto propio). */
const CLINICAN_TESTS = 385

export function AboutSection() {
  const t = useTranslations()
  const stats = [
    { value: PROJECTS.length, label: t.about.stats.projects },
    { value: CLINICAN_TESTS, label: t.about.stats.tests },
    { value: SKILLS.length, label: t.about.stats.skills },
  ]

  return (
    <div data-section="about" className="bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 md:gap-16 lg:grid-cols-12 lg:gap-x-6">
        {/* 6 columnas: "Sobre mí" cabe en una línea (si partiera, la tilde de "MÍ" chocaría con la línea de arriba). */}
        <SectionTitle className="lg:col-span-6">{t.about.title}</SectionTitle>
        <p className="max-w-3xl text-pretty font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] md:text-[2.25rem] md:leading-[1.15] lg:col-span-6 lg:pt-2">
          {t.about.body}
        </p>

        <dl className="grid grid-cols-3 border-t border-line lg:col-span-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-col-reverse justify-end gap-3 border-l border-line pl-3 pt-6 first:border-l-0 first:pl-0 sm:pl-6 md:gap-4 md:pt-8 lg:pl-8"
            >
              <dt className="font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-fg-muted sm:text-xs md:text-sm">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(2.75rem,12vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em]">
                <CountUp to={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
