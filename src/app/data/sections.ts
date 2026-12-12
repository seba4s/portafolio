export const SECTION_IDS = [
  'inicio',
  'sobre-mi',
  'proyectos',
  'skills',
  'experiencia',
  'testimonios',
  'contacto',
] as const

export type SectionId = (typeof SECTION_IDS)[number]
