import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { CONTACT } from '../../data/contact'
import { useTranslations } from '../../i18n/translations'
import { scrollToSection } from '../../motion'

const link = 'inline-flex items-center gap-2 text-fg-muted transition-opacity duration-200 hover:text-fg'

export function Footer() {
  const t = useTranslations()
  return (
    <footer className="border-t border-line bg-bg px-6 py-10 text-fg md:px-10">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display text-4xl font-bold leading-none tracking-[-0.05em]">SL</span>
          <p className="font-mono text-xs text-fg-muted">
            © {new Date().getFullYear()} Sebastián López · {t.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-sm">
          <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={link}>
            <Github aria-hidden size={16} />
            GitHub
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            <Linkedin aria-hidden size={16} />
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('inicio')}
            aria-label={t.footer.backToTop}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-fg transition-transform duration-200 hover:border-fg active:scale-95"
          >
            <ArrowUp aria-hidden size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
