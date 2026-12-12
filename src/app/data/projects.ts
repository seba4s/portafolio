import oneGameImage from '../../assets/f0d790da1127d43640d81f248eb39a3b572ee768.png';

export type ProjectSlug = 'clinican' | 'streamchat' | 'pulso' | 'one-game' | 'codex' | 'kuntur';

export interface Project {
  slug: ProjectSlug;
  name: string; // no se traduce
  featured: boolean;
  stack: string[]; // nombres de tecnologías, no se traducen
  /** `value` es literal e independiente del idioma; `labelKey` es una ruta en `translations[lang]`. */
  metrics: { value: string; labelKey: string }[];
  links: { repo?: string; demo?: string };
  /** `accent` es un color CSS (referencia a token) para las portadas diseñadas. */
  cover: { image?: string; accent: string };
}

/** Textos traducibles de cada proyecto: `translations[lang].projectItems[slug]`. */
export interface ProjectText {
  tagline: string;
  role: string;
  summary: string;
  highlights: string[];
  architecture: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'clinican',
    name: 'CLINICAN',
    featured: true,
    stack: ['Python', 'PySide6/QML', 'SQLite', 'WhatsApp Business API', 'pytest', 'GitHub Actions'],
    metrics: [
      { value: '385', labelKey: 'projectMetrics.tests' },
      { value: 'CI', labelKey: 'projectMetrics.ciWinUbuntu' },
      { value: '~10k', labelKey: 'projectMetrics.linesOfCode' },
    ],
    links: { repo: 'https://github.com/seba4s/Clinican' },
    cover: { accent: 'var(--accent)' },
  },
  {
    slug: 'streamchat',
    name: 'StreamChat',
    featured: false,
    stack: ['Java 17', 'Spring Boot', 'RabbitMQ', 'Kafka', 'PostgreSQL', 'Docker', 'Nginx', 'AWS EC2'],
    metrics: [
      { value: '7', labelKey: 'projectMetrics.microservices' },
      { value: '531', labelKey: 'projectMetrics.tests' },
      { value: '100/100', labelKey: 'projectMetrics.orderedMessages' },
    ],
    links: { repo: 'https://github.com/juangallardo19/Stream-Chat' },
    cover: { accent: 'var(--accent-2)' },
  },
  {
    slug: 'pulso',
    name: 'Pulso',
    featured: false,
    stack: ['Angular 21', 'TypeScript', 'Signals', 'Vitest'],
    metrics: [
      { value: '22', labelKey: 'projectMetrics.screens' },
      { value: '~270', labelKey: 'projectMetrics.tests' },
    ],
    links: { repo: 'https://github.com/juangallardo19/Pulso' },
    cover: { accent: 'var(--accent)' },
  },
  {
    slug: 'one-game',
    name: 'ONE GAME',
    featured: false,
    // "AI" es neutral entre idiomas; el antiguo tag traducible sigue en projects.aiTag.
    stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'AI'],
    metrics: [],
    links: {
      repo: 'https://github.com/seba4s/ONE-GAME.git',
      demo: 'https://one-game-iota.vercel.app/',
    },
    cover: { image: oneGameImage, accent: 'var(--accent-2)' },
  },
  {
    slug: 'codex',
    name: 'CODEX',
    featured: false,
    stack: ['Unity 6', 'C#', 'URP 2D'],
    metrics: [
      { value: '54', labelKey: 'projectMetrics.csharpScripts' },
      { value: '5', labelKey: 'projectMetrics.upgrades' },
      { value: '8', labelKey: 'projectMetrics.tutorials' },
    ],
    links: { repo: 'https://github.com/seba4s/codex' },
    cover: { accent: 'var(--accent-2)' },
  },
  {
    slug: 'kuntur',
    name: 'KUNTUR',
    featured: false,
    stack: ['Cisco Packet Tracer', 'Cisco IOS', 'OSPF', 'DHCP', 'SMTP/POP3'],
    metrics: [
      { value: '5', labelKey: 'projectMetrics.sites' },
      { value: 'OSPF', labelKey: 'projectMetrics.routing' },
      { value: 'Ring', labelKey: 'projectMetrics.topology' },
    ],
    links: {},
    cover: { accent: 'var(--accent)' },
  },
];
