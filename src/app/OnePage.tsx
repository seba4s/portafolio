import { Hero } from './components/hero/Hero';
import { AboutSection } from './components/about/AboutSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { SkillsKeyboard } from './components/skills/SkillsKeyboard';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';
import { ContactSection } from './components/contact/ContactSection';
import { Navbar } from './components/nav/Navbar';
import { Footer } from './components/contact/Footer';
import { Toaster } from 'sonner';
import { useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useTheme } from './context/theme-context';

// Helper for scroll-into-view smooth
const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

function OnePage() {
  const { theme } = useTheme();

  // Siempre ir al inicio al cargar/recargar la página y limpiar el hash de la URL.
  // Se conservan la query (?proyecto=<slug>, vista de detalle compartible) y history.state.
  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (window.location.hash) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F9FAFB] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section id="inicio">
          <Hero />
        </section>
        <SectionFadeIn id="sobre-mi">
          <AboutSection />
        </SectionFadeIn>
        <SectionFadeIn id="proyectos">
          <ProjectsSection />
        </SectionFadeIn>
        <SectionFadeIn id="skills">
          <SkillsKeyboard />
        </SectionFadeIn>
        <SectionFadeIn id="experiencia">
          <ExperienceSection />
        </SectionFadeIn>
        <SectionFadeIn id="testimonios">
          <TestimonialsSection />
        </SectionFadeIn>
        <SectionFadeIn id="contacto">
          <ContactSection />
        </SectionFadeIn>
      </main>
      <Footer />
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: theme === 'dark' ? '#111827' : '#FFFFFF',
            color: theme === 'dark' ? '#F9FAFB' : '#0F172A',
            border: '1px solid #22C55E',
          },
        }}
      />
    </div>
  );
}

// Animación de fade-in y slide-up al hacer scroll
function SectionFadeIn({ id, children }: { id: string; children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  return (
    <section id={id} ref={ref} className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="w-full"
      >
        {children}
      </motion.div>
    </section>
  );
}

export default OnePage;
