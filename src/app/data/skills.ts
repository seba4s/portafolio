import { createElement, type ReactNode } from 'react';
import {
  Atom,
  Box,
  Cloud,
  Coffee,
  Container,
  Database,
  Feather,
  Leaf,
  Network,
  Rabbit,
  Shield,
  Waypoints,
  Wind,
  type LucideIcon,
} from 'lucide-react';

export interface Skill {
  /** Clave de `translations[lang].skillItems`. */
  id: string;
  /** Nombre de la tecnología; no se traduce. Es el nombre accesible de la tecla. */
  label: string;
  /** Letra (minúscula) que presiona la tecla desde el teclado físico. */
  hotkey: string;
  /** Color del keycap (#RRGGBB). */
  color: string;
  /** Color del texto e icono sobre el keycap (#RRGGBB); contraste AA con `color` (lo cubre un test). */
  ink: string;
  icon: ReactNode;
}

/**
 * Colores de los keycaps: tonos inspirados en la marca de cada tecnología, ajustados para que
 * el texto del keycap cumpla AA. Es la ÚNICA excepción a la regla de "sin hex en componentes":
 * son datos (cada tecla tiene su color propio, igual en tema claro y oscuro), no tokens de UI.
 */
const INK_DARK = '#0B0B0C';
const INK_LIGHT = '#F2F2EC';

const icon = (Icon: LucideIcon) => createElement(Icon, { size: 26, strokeWidth: 2.25, 'aria-hidden': true });
/** Monograma tipográfico para las tecnologías sin un icono genérico adecuado. */
const mono = (text: string) => createElement('span', { className: 'skill-mono', 'aria-hidden': true }, text);

/** Rejilla: 3 columnas en móvil y 6 desde 768 px (18 teclas → 6×3 o 3×6). */
export const SKILL_COLUMNS = { base: 3, md: 6 } as const;

/** Orden de lectura por filas: lenguajes, frameworks, datos e infraestructura. */
export const SKILLS: Skill[] = [
  { id: 'python', label: 'Python', hotkey: 'p', color: '#FFD43B', ink: INK_DARK, icon: mono('Py') },
  { id: 'java', label: 'Java', hotkey: 'j', color: '#E76F00', ink: INK_DARK, icon: icon(Coffee) },
  { id: 'typescript', label: 'TypeScript', hotkey: 't', color: '#2F67AF', ink: INK_LIGHT, icon: mono('TS') },
  { id: 'javascript', label: 'JavaScript', hotkey: 's', color: '#F7DF1E', ink: INK_DARK, icon: mono('JS') },
  { id: 'csharp', label: 'C#', hotkey: 'c', color: '#68217A', ink: INK_LIGHT, icon: mono('C#') },
  { id: 'unity', label: 'Unity', hotkey: 'u', color: '#E8E8E3', ink: INK_DARK, icon: icon(Box) },
  { id: 'react', label: 'React', hotkey: 'r', color: '#61DAFB', ink: INK_DARK, icon: icon(Atom) },
  { id: 'nextjs', label: 'Next.js', hotkey: 'n', color: '#141416', ink: INK_LIGHT, icon: mono('N') },
  { id: 'angular', label: 'Angular', hotkey: 'a', color: '#C3002F', ink: INK_LIGHT, icon: icon(Shield) },
  { id: 'springboot', label: 'Spring Boot', hotkey: 'b', color: '#6DB33F', ink: INK_DARK, icon: icon(Leaf) },
  { id: 'tailwind', label: 'Tailwind', hotkey: 'w', color: '#38BDF8', ink: INK_DARK, icon: icon(Wind) },
  { id: 'sqlite', label: 'SQLite', hotkey: 'l', color: '#003B57', ink: INK_LIGHT, icon: icon(Feather) },
  { id: 'postgresql', label: 'PostgreSQL', hotkey: 'g', color: '#336791', ink: INK_LIGHT, icon: icon(Database) },
  { id: 'rabbitmq', label: 'RabbitMQ', hotkey: 'm', color: '#FF6600', ink: INK_DARK, icon: icon(Rabbit) },
  { id: 'docker', label: 'Docker', hotkey: 'd', color: '#2496ED', ink: INK_DARK, icon: icon(Container) },
  { id: 'kafka', label: 'Kafka', hotkey: 'k', color: '#2B2B2E', ink: INK_LIGHT, icon: icon(Waypoints) },
  { id: 'aws', label: 'AWS', hotkey: 'e', color: '#FF9900', ink: INK_DARK, icon: icon(Cloud) },
  { id: 'cisco', label: 'Cisco', hotkey: 'i', color: '#049FD9', ink: INK_DARK, icon: icon(Network) },
];
