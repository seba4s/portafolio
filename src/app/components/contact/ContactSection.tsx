import { motion } from 'motion/react'
import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { CONTACT } from '../../data/contact'
import { useTranslations } from '../../i18n/translations'
import { DURATION, EASE, usePrefersReducedMotion } from '../../motion'
import { SectionTitle } from '../SectionTitle'
import { CopyEmailButton } from './CopyEmailButton'

const pill =
  'inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-mono text-sm uppercase tracking-[0.1em] transition-[transform,opacity] duration-200 active:scale-95'
const ghost = `${pill} border border-line text-fg hover:border-fg`

export function ContactSection() {
  const t = useTranslations()
  const reduced = usePrefersReducedMotion()

  return (
    <div data-section="contact" className="bg-bg px-6 py-24 text-fg md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionTitle size="text-[clamp(3.25rem,15vw,15rem)]">{t.contact.title}</SectionTitle>
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: DURATION.section, ease: EASE }}
          className="mt-10 border-t border-line pt-10 md:mt-16 md:pt-14"
        >
          <p className="max-w-2xl text-pretty font-sans text-lg text-fg-muted md:text-xl">{t.contact.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 md:mt-10">
            <a
              href={`mailto:${CONTACT.email}`}
              className="min-w-0 max-w-full break-words font-display text-[clamp(1rem,4.9vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] hover:text-accent-text"
            >
              {CONTACT.email}
            </a>
            <CopyEmailButton email={CONTACT.email} />
          </div>

          <div className="mt-10 flex flex-wrap gap-3 md:mt-14">
            <a href={`mailto:${CONTACT.email}`} className={`${pill} bg-accent text-on-accent hover:scale-[1.03]`}>
              {t.contact.writeEmail}
              <ArrowUpRight aria-hidden size={18} />
            </a>
            <a href={CONTACT.cvPath} download className={ghost}>
              <Download aria-hidden size={18} />
              {t.contact.downloadCv}
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={ghost}>
              <Github aria-hidden size={18} />
              GitHub
            </a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={ghost}>
              <Linkedin aria-hidden size={18} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
