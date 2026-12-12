# Rediseño del portafolio — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rehacer por completo la interfaz del portafolio (paleta Racing lima/negro, parallax, cursor reveal, teclado de skills en CSS 3D) y presentar 6 proyectos con CLINICAN destacado, en 4 idiomas.

**Architecture:** Página única React (`OnePage.tsx`) con secciones por id. Los colores salen de tokens CSS (`theme.css`) espejados en `src/app/design/tokens.ts`; el movimiento pasa por hooks comunes (`usePrefersReducedMotion`, `useFinePointer`) para que cada efecto tenga su alternativa táctil y sin animación. Los proyectos son datos tipados (`src/app/data/projects.ts`) más textos en `translations.ts`; la vista de detalle se sincroniza con `?proyecto=<slug>`.

**Tech Stack:** React 18, Vite 6, Tailwind CSS 4, `motion` 12, `lenis`, `sonner`, `lucide-react`; pruebas con Vitest 3 + Testing Library + jsdom; verificación visual con Playwright (preinstalado) y Lighthouse.

**Spec:** `docs/superpowers/specs/2026-12-03-rediseno-portafolio-design.md` (fuente de contenido de proyectos: `docs/superpowers/specs/2026-12-03-proyectos-fuente.md`).

## Global Constraints

- Sin backend, sin CMS, sin migrar de framework, sin Three.js/R3F/Spline.
- Ningún hex suelto en componentes: solo tokens (`var(--accent)` o utilidades Tailwind mapeadas a tokens). Desaparecen `#22C55E`, `#3B82F6`, `#0F172A`, `#F9FAFB`, `#9CA3AF`, `#111827`, `#0B1222`.
- Paleta exacta: oscuro `--bg #0B0B0C`, `--surface #151517`, `--fg #F2F2EC`, `--fg-muted #9A9A92`, `--accent #D4FF00`, `--accent-text #D4FF00`, `--on-accent #0B0B0C`, `--accent-2 #FF5A1F`, `--border rgba(242,242,236,.10)`; claro `--bg #F4F1EA`, `--surface #FFFFFF`, `--fg #0B0B0C`, `--fg-muted #55554F`, `--accent #D4FF00`, `--accent-text #587000`, `--on-accent #0B0B0C`, `--accent-2 #E84A10`, `--border rgba(11,11,12,.10)`.
- Texto sobre lima siempre `--on-accent`; lima nunca como texto en tema claro; contraste AA (≥ 4.5:1) en todo texto.
- Solo se animan `transform`, `opacity`, `clip-path`/`mask`. Microinteracciones 150–300 ms, entradas de sección 500–800 ms.
- `prefers-reduced-motion: reduce` → sin Lenis, sin parallax, entradas solo con opacidad, reveal estático.
- Cursor personalizado solo con `(pointer: fine)`.
- Todo texto visible en `es`, `en`, `pt`, `fr` (misma forma de claves en los 4).
- Orden de secciones: Hero → Sobre mí → Proyectos → Skills → Experiencia → Testimonios → Contacto → Footer.
- Orden de proyectos: CLINICAN (destacado), StreamChat, Pulso, ONE GAME, CODEX, KUNTUR. Consumo de Energía no aparece.
- KUNTUR sin ningún link. StreamChat con rol general ("Desarrollo en equipo"). En "Sobre mí" solo cifras atribuibles al usuario ("6 proyectos", "385 tests en CLINICAN", nº de teclas de skills).
- No inventar arquitectura, cifras ni decisiones de proyectos: todo sale del documento fuente.
- El formulario de contacto se elimina; no se conecta a servicios externos.
- Criterios finales: Lighthouse móvil Performance ≥ 90, Accessibility ≥ 95, CLS < 0.05; sin scroll horizontal de 375 px a 1440 px; foco visible (anillo lima).

## Review Focus

1. **Dispositivo táctil:** reveal, tilt y cursor dependen del mouse → en `(pointer: coarse)` el reveal se anima solo, no se monta el cursor, y nada queda inaccesible. (Pruebas en Tareas 3 y 6.)
2. **Deep link inválido:** `?proyecto=foo` o `?proyecto=` al cargar → la página carga normal, sin modal ni error, y el parámetro se limpia. (Prueba en Tarea 8.)
3. **Cambio de idioma con el detalle abierto:** el modal sigue abierto y su texto cambia al idioma nuevo. (Prueba en Tarea 8.)
4. **Portapapeles no disponible** (`navigator.clipboard` indefinido o rechazado) → toast de error con el email visible y el botón `mailto:` sigue funcionando. (Prueba en Tarea 11.)
5. **Teclado físico con foco en otro control:** pulsar letras mientras se escribe en un campo o con el menú abierto no debe activar teclas del teclado de skills. (Prueba en Tarea 9.)

---

## Estructura de archivos

| Archivo | Responsabilidad |
|---|---|
| `vitest.config.ts`, `src/test/setup.ts` | Entorno de pruebas (jsdom, jest-dom, mocks de `matchMedia`, `IntersectionObserver`) |
| `src/app/design/tokens.ts` | Paleta como datos (fuente única para pruebas de contraste) |
| `src/app/design/contrast.ts` | `contrastRatio(a, b)` WCAG |
| `src/styles/theme.css` | Variables CSS por tema + mapeo `@theme` de Tailwind; sin overrides `.bg-\[#…\]` |
| `src/styles/fonts.css` | Space Grotesk (display), Inter (cuerpo), JetBrains Mono (cifras/etiquetas) vía `@fontsource` |
| `src/app/motion/usePrefersReducedMotion.ts`, `useFinePointer.ts` | Hooks de media query |
| `src/app/motion/SmoothScroll.tsx` | Provider de Lenis + `scrollToSection(id)` |
| `src/app/motion/CustomCursor.tsx` | Punto lima que crece sobre `a, button, [data-cursor]` |
| `src/app/data/contact.ts` | Email, LinkedIn, GitHub, ruta del CV (valores ya presentes hoy en `ContactPage.tsx`/`Footer.tsx`) |
| `src/app/data/projects.ts` | Lista tipada de proyectos |
| `src/app/data/skills.ts` | Lista tipada de teclas |
| `src/app/hooks/useProjectParam.ts` | Sincroniza `?proyecto=` con el estado |
| `src/app/components/nav/Navbar.tsx`, `MenuOverlay.tsx` | Navbar de píldoras y menú a pantalla completa |
| `src/app/components/hero/Hero.tsx`, `CursorReveal.tsx` | Hero con parallax y reveal |
| `src/app/components/projects/*` | `ProjectsSection`, `FeaturedProject`, `ProjectCard`, `ProjectCover`, `ProjectDetail` |
| `src/app/components/skills/SkillsKeyboard.tsx`, `skills-keyboard.css` | Teclado CSS 3D |
| `src/app/components/about/AboutSection.tsx`, `CountUp.tsx` | Sobre mí con cifras |
| `src/app/components/experience/ExperienceSection.tsx` | Timeline con línea que se dibuja |
| `src/app/components/testimonials/TestimonialsSection.tsx` | Tarjetas apiladas |
| `src/app/components/contact/ContactSection.tsx`, `CopyEmailButton.tsx`, `Footer.tsx` | Contacto sin formulario |
| `src/app/OnePage.tsx` | Ensambla secciones en orden |
| `scripts/optimize-images.mjs` | Genera WebP/AVIF de `src/assets` |
| `e2e/smoke.mjs` | Verificación con Playwright: overflow, consola, capturas |

Se eliminan: `src/app/pages/*`, `src/app/components/{Card,Input,Button,Badge,Layout,DecoraCircles,Hero,Navbar,Footer}.tsx` (reemplazados), `src/app/components/ui/` (no se importa en la app), `src/app/routes.tsx`, `fotodeperfil.jpg` de la raíz, `scripts/commit-changes.*` solo si no se usan en `package.json` (no lo están: se eliminan).

---

### Task 1: Entorno de pruebas, tokens y tema

**Files:**
- Create: `vitest.config.ts`, `src/test/setup.ts`, `src/app/design/tokens.ts`, `src/app/design/contrast.ts`, `src/app/design/tokens.test.ts`
- Modify: `package.json` (scripts `test`, `test:run`; devDeps `vitest@^3`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, `jsdom`), `src/styles/theme.css`, `src/styles/fonts.css`, `index.html` (`lang="es"`, `<title>Sebastián López — Software Developer</title>`, meta description)

**Interfaces:**
- Produces: `tokens: Record<'dark'|'light', Record<TokenName, string>>`, `type TokenName = 'bg'|'surface'|'fg'|'fgMuted'|'accent'|'accentText'|'onAccent'|'accent2'|'border'`; `contrastRatio(hexA: string, hexB: string): number`. Utilidades Tailwind `bg-bg`, `bg-surface`, `text-fg`, `text-fg-muted`, `bg-accent`, `text-accent`, `text-on-accent`, `border-line`, `font-display`, `font-sans`, `font-mono`. `src/test/setup.ts` expone `mockMatchMedia(matches: Record<string, boolean>)`.

- [ ] **Step 1: Instalar devDeps y crear config** (`environment: 'jsdom'`, `setupFiles: ['src/test/setup.ts']`, `globals: true`). En setup: importar `@testing-library/jest-dom/vitest`, definir `mockMatchMedia` y un `IntersectionObserver` falso.
- [ ] **Step 2: Escribir pruebas que fallan** en `tokens.test.ts`:

```ts
test('contrastRatio conocido', () => {
  expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  expect(contrastRatio('#587000', '#F4F1EA')).toBeCloseTo(4.99, 1);
});
test.each(['dark', 'light'] as const)('texto AA en %s', (t) => {
  const k = tokens[t];
  for (const fg of [k.fg, k.fgMuted, k.accentText]) expect(contrastRatio(fg, k.bg)).toBeGreaterThanOrEqual(4.5);
  expect(contrastRatio(k.onAccent, k.accent)).toBeGreaterThanOrEqual(4.5);
});
test('theme.css coincide con tokens.ts', () => {
  const css = readFileSync('src/styles/theme.css', 'utf8');
  expect(css).toContain(`--accent: ${tokens.dark.accent}`);
  expect(css).toContain(`--accent-text: ${tokens.light.accentText}`);
  expect(css).not.toMatch(/#22C55E|#0F172A/i);
});
```

- [ ] **Step 3: Ejecutar** `npx vitest run src/app/design` → FAIL (módulos inexistentes).
- [ ] **Step 4: Implementar** tokens, `contrastRatio` (luminancia relativa WCAG 2.x) y reescribir `theme.css`: variables en `:root` (oscuro, por defecto) y `html[data-theme='light']`; bloque `@theme inline` que mapea a utilidades; borrar los overrides `html[data-theme='light'] .bg-\[…\]`; `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }`. Si `--fg-muted` claro o algún valor no pasa AA, **no** cambiar el hex del spec sin avisar: dejar la prueba roja y reportarlo. Fuentes: `npm i @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource/jetbrains-mono` e importarlas en `fonts.css`.
- [ ] **Step 5: Ejecutar** `npx vitest run src/app/design` → PASS; `npm run build` → OK.
- [ ] **Step 6: Commit** `feat: add design tokens, theme variables and test setup`

### Task 2: Limpieza de dependencias y código muerto

**Files:**
- Delete: `src/app/components/ui/`, `src/app/routes.tsx`, `src/app/components/Layout.tsx`, `src/app/pages/HomePage.tsx`, `fotodeperfil.jpg` (raíz), `scripts/commit-changes.*`
- Modify: `package.json`, `package-lock.json`, `README.md` (comandos `dev`, `build`, `test`)

**Interfaces:** ninguna nueva.

- [ ] **Step 1:** Listar imports reales: `grep -rhoE "from '[^.][^']*'" src | sort -u`. Desinstalar todo paquete de `dependencies` que no aparezca (esperado: `@mui/*`, `@emotion/*`, `@radix-ui/*`, `react-router`, `react-slick`, `recharts`, `react-dnd*`, `cmdk`, `vaul`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-hook-form`, `react-resizable-panels`, `react-responsive-masonry`, `react-popper`, `@popperjs/core`, `next-themes`, `date-fns`, `canvas-confetti`, `class-variance-authority`, `tw-animate-css` salvo que `tailwind.css` lo importe). Mover `react` y `react-dom` a `dependencies` (hoy están solo como peer). Instalar `lenis`.
- [ ] **Step 2:** `npm run build` y `npx vitest run` → ambos OK; anotar en el commit el tamaño del bundle antes/después.
- [ ] **Step 3: Commit** `chore: remove unused dependencies and dead code`

### Task 3: Base de movimiento (hooks, scroll suave, cursor)

**Files:**
- Create: `src/app/motion/usePrefersReducedMotion.ts`, `useFinePointer.ts`, `SmoothScroll.tsx`, `CustomCursor.tsx`, `motion.test.tsx`
- Modify: `src/app/App.tsx` (envolver con `SmoothScroll`, montar `CustomCursor`)

**Interfaces:**
- Produces: `usePrefersReducedMotion(): boolean`; `useFinePointer(): boolean` (ambos se actualizan con `change` de `matchMedia`); `<SmoothScroll>{children}</SmoothScroll>`; `scrollToSection(id: string): void` (usa Lenis si está activo, si no `scrollIntoView({behavior: reduced ? 'auto' : 'smooth'})`); `useSmoothScroll(): { lenis: Lenis | null }`; `<CustomCursor />`. Constantes `DURATION = { micro: 0.2, section: 0.65 }`, `EASE = [0.22, 1, 0.36, 1]` exportadas desde `src/app/motion/constants.ts`.

- [ ] **Step 1: Pruebas que fallan:**
  - `usePrefersReducedMotion` devuelve `true` con `mockMatchMedia({'(prefers-reduced-motion: reduce)': true})` y reacciona a un `change`.
  - `SmoothScroll` **no** instancia Lenis con movimiento reducido (mock de `lenis` con `vi.mock`, `expect(Lenis).not.toHaveBeenCalled()`), y sí con movimiento normal.
  - `CustomCursor` no renderiza nada con `(pointer: fine)` en `false`; con `true` renderiza un elemento `aria-hidden="true"`.
- [ ] **Step 2:** `npx vitest run src/app/motion` → FAIL.
- [ ] **Step 3: Implementar.** Lenis con su bucle `requestAnimationFrame`, destruir en unmount. El cursor sigue al puntero con `useSpring` de `motion`, escala ×3 sobre `a, button, [data-cursor]`, `pointer-events: none`, y añade `cursor: none` a `html` solo mientras está montado.
- [ ] **Step 4:** `npx vitest run src/app/motion` → PASS.
- [ ] **Step 5: Commit** `feat: add motion foundation (reduced motion, smooth scroll, custom cursor)`

### Task 4: Paridad de i18n y textos base

**Files:**
- Modify: `src/app/i18n/translations.ts`
- Create: `src/app/i18n/translations.test.ts`, `src/app/data/contact.ts`

**Interfaces:**
- Consumes: `Language` de `language-context.tsx`.
- Produces: grupos de claves nuevos en cada idioma: `nav` (`menu`, `contact`, `home`, `about`, `projects`, `skills`, `experience`, `testimonials`, `language`, `theme`, `close`), `hero` (`role`, `tagline`, `ctaProjects`, `ctaCv`, `scrollHint`), `about` (`title`, `body`, `stats.projects`, `stats.tests`, `stats.skills`), `skills` (`title`, `hint`), `contact` (`title`, `subtitle`, `copyEmail`, `copied`, `copyFailed`, `writeEmail`, `downloadCv`), `projects` (`title`, `subtitle`, `featured`, `role`, `stack`, `repo`, `demo`, `noLinks`, `viewDetail`, `close`). Se quitan claves del formulario. `contact.ts`: `CONTACT = { email, github, linkedin, cvPath: '/Sebastian Lopez CV.pdf' }` con los valores existentes en el repo.

- [ ] **Step 1: Prueba que falla:** función `keyPaths(obj): string[]` (rutas de hojas ordenadas) y `expect(keyPaths(translations[lang])).toEqual(keyPaths(translations.es))` para `en`, `pt`, `fr`; ninguna hoja vacía; existe `translations.es.hero.ctaProjects`.
- [ ] **Step 2:** `npx vitest run src/app/i18n` → FAIL.
- [ ] **Step 3: Escribir textos.** ES y EN redactados con tono cercano y profesional; PT y FR traducidos de ellos. Conservar textos de Experiencia y Testimonios existentes.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: restructure translations for redesign with key parity test`

### Task 5: Navbar y menú overlay

**Files:**
- Create: `src/app/components/nav/Navbar.tsx`, `MenuOverlay.tsx`, `nav.test.tsx`, `src/app/hooks/useActiveSection.ts`

**Interfaces:**
- Consumes: `scrollToSection`, `useTheme`, `useLanguage`, `useTranslations`.
- Produces: `SECTION_IDS = ['inicio','sobre-mi','proyectos','skills','experiencia','testimonios','contacto'] as const` (en `src/app/data/sections.ts`); `useActiveSection(ids: readonly string[]): string` (IntersectionObserver); `<Navbar />`; `<MenuOverlay open: boolean onClose: () => void />`; mientras está abierto, `document.body.dataset.menuOpen = 'true'` (lo usa la Tarea 9).

- [ ] **Step 1: Pruebas que fallan:**
  - Clic en "Menú" abre un `role="dialog"` con `aria-modal="true"` y los 7 enlaces; `Escape` lo cierra y el foco vuelve al botón "Menú".
  - Tab dentro del overlay no sale de él (foco atrapado).
  - Clic en un enlace llama a `scrollToSection('proyectos')` (mock) y cierra el menú.
  - Cambiar idioma desde el overlay actualiza el texto del botón "Menú".
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Monograma "SL" a la izquierda; píldoras "Menú ●" y "Contacto →" (esta con `bg-accent text-on-accent`). Navbar se oculta al bajar (> 80 px) y reaparece al subir (`useScroll`/`useMotionValueEvent`), siempre visible con movimiento reducido. Overlay a pantalla completa con enlaces en `font-display` grandes, sección activa marcada, selector de idioma y tema; bloqueo de scroll (`lenis.stop()` / `overflow: hidden`).
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: add pill navbar and full-screen menu overlay`

### Task 6: Hero con parallax y cursor reveal

**Files:**
- Create: `src/app/components/hero/Hero.tsx`, `CursorReveal.tsx`, `hero.test.tsx`
- Modify: `scripts/optimize-images.mjs` (crear) + `package.json` (devDep `sharp`, script `optimize:images`)

**Interfaces:**
- Consumes: `usePrefersReducedMotion`, `useFinePointer`, `scrollToSection`, `CONTACT.cvPath`.
- Produces: `<CursorReveal base: string reveal: string alt: string radius?: number />` (radio por defecto 140 px); `<Hero />`. `optimize-images.mjs` genera `src/assets/optimized/<nombre>.{webp,avif}` a 1200 px y 600 px de ancho.

- [ ] **Step 1: Pruebas que fallan:**
  - `CursorReveal` con puntero fino: `pointermove` sobre el contenedor fija `--x`/`--y` en su `style` relativos al rect.
  - Con puntero grueso y movimiento normal: la capa de reveal tiene `data-mode="auto"`.
  - Con movimiento reducido: `data-mode="static"` y la capa reveal no se renderiza.
  - Solo la imagen base lleva `alt`; la capa reveal tiene `alt=""` (decorativa).
  - `Hero` muestra un `h1` con "Sebastián López" y dos enlaces/botones: "Ver proyectos" y "Descargar CV" (`href` = `cvPath`, atributo `download`).
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Reveal con `mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 99%, transparent 100%)` sobre la segunda imagen; `--x/--y` actualizados en `requestAnimationFrame` (sin re-render de React). Modo auto: animación lenta en bucle del círculo (keyframes sobre las variables con `@property`). Base `sebas.jpg`, reveal `fotodeperfil2.jpg` (sus versiones WebP con `<picture>`), `fetchpriority="high"` y `width`/`height` explícitos para no causar CLS. Nombre en dos líneas `font-display` enorme (`clamp(3.5rem, 12vw, 11rem)`), cada línea con `useTransform` de `scrollYProgress` a distinta velocidad (desactivado con movimiento reducido).
- [ ] **Step 4:** PASS; `npm run optimize:images` genera archivos.
- [ ] **Step 5: Commit** `feat: add hero with parallax name and cursor reveal`

### Task 7: Datos de proyectos y sus textos

**Files:**
- Create: `src/app/data/projects.ts`, `src/app/data/projects.test.ts`
- Modify: `src/app/i18n/translations.ts` (bloque `projectItems`)

**Interfaces:**
- Produces:

```ts
export type ProjectSlug = 'clinican' | 'streamchat' | 'pulso' | 'one-game' | 'codex' | 'kuntur';
export interface Project {
  slug: ProjectSlug;
  name: string;               // no se traduce
  featured: boolean;
  stack: string[];            // nombres de tecnologías, no se traducen
  metrics: { value: string; labelKey: string }[]; // 2–3, value literal ("385"), label en i18n
  links: { repo?: string; demo?: string };
  cover: { image?: string; accent: string }; // accent: color de la portada diseñada
}
export const PROJECTS: Project[];
// translations[lang].projectItems[slug] = { tagline, role, summary, highlights: string[], architecture: string[] }
```

- [ ] **Step 1: Pruebas que fallan:**
  - Slugs en orden exacto `['clinican','streamchat','pulso','one-game','codex','kuntur']`, únicos; solo `clinican` tiene `featured: true`.
  - `kuntur.links` es `{}`; ningún link contiene `claude.ai`.
  - Ningún texto ni stack menciona "Consumo", "PySpark" ni "Power BI".
  - Para cada idioma y slug existen `tagline`, `role`, `summary`, ≥ 2 `highlights`.
  - `streamchat` → `role` en ES es exactamente "Desarrollo en equipo".
  - Cada `metrics.labelKey` existe en los 4 idiomas.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Escribir datos** desde `2026-12-03-proyectos-fuente.md` y la tabla §7.4 del spec. Métricas: CLINICAN `385 tests`, `CI Windows + Ubuntu`, `~10k líneas`; StreamChat `7 microservicios`, `531 tests`, `100/100 mensajes en orden`; Pulso `22 pantallas`, `~270 tests`; CODEX `54 scripts C#`, `5 mejoras`, `8 tutoriales`; KUNTUR `5 sedes`, `OSPF`, `topología en anillo`; ONE GAME: textos y links actuales (`one-game-iota.vercel.app`, repo actual), sin métricas inventadas (`metrics: []` permitido solo aquí). Roles: CLINICAN "Autor único"; Pulso "Check-in diario, inicio y Bienestar U, con sus pruebas"; CODEX "Equipo de 3"; KUNTUR "Diseño de la red". `architecture` solo con lo que dice la fuente.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: add typed project data and translations`

### Task 8: Sección de proyectos y vista de detalle

**Files:**
- Create: `src/app/hooks/useProjectParam.ts`, `src/app/components/projects/{ProjectsSection,FeaturedProject,ProjectCard,ProjectCover,ProjectDetail}.tsx`, `projects.test.tsx`

**Interfaces:**
- Consumes: `PROJECTS`, `Project`, `ProjectSlug`, `useTranslations`, `useFinePointer`, `usePrefersReducedMotion`.
- Produces: `useProjectParam(): { slug: ProjectSlug | null; open(slug: ProjectSlug): void; close(): void }` — `open` hace `history.pushState` con `?proyecto=slug`; `close` hace `history.back()` si la entrada la creó `open`, si no `replaceState` sin el parámetro; escucha `popstate`; al montar, un slug desconocido o vacío se limpia con `replaceState`. `<ProjectsSection />`.

- [ ] **Step 1: Pruebas que fallan:**
  - Renderiza 1 destacado (CLINICAN) + 5 tarjetas en el orden del spec.
  - Clic en la tarjeta de Pulso → `role="dialog"` con nombre "Pulso" y `location.search === '?proyecto=pulso'`.
  - `Escape` cierra el diálogo y quita el parámetro; el foco vuelve a la tarjeta.
  - `popstate` tras abrir cierra el diálogo (botón atrás).
  - Al montar con `?proyecto=clinican` el diálogo empieza abierto.
  - Al montar con `?proyecto=foo` y con `?proyecto=`: no hay diálogo, no lanza, `location.search === ''`.
  - Con el diálogo abierto, cambiar idioma a `en` muestra el `summary` en inglés y el diálogo sigue abierto.
  - La tarjeta de KUNTUR no tiene enlaces a repo ni demo y muestra el texto `projects.noLinks`.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** `FeaturedProject` a ancho completo con tilt (±6°) y parallax interno ligado al puntero solo con puntero fino y sin movimiento reducido. Tarjetas: portada, nombre, tagline, métricas en `font-mono`, chips de stack, rol, links (`target="_blank" rel="noopener noreferrer"`). `ProjectCover`: si `cover.image` existe usa `<img loading="lazy">` con tamaño fijo por `aspect-ratio`; si no, portada diseñada en SVG/CSS con nombre en `font-display`, color `cover.accent` sobre `--surface` y patrón del dominio (calendario para CLINICAN, burbujas para StreamChat, onda de pulso para Pulso, píxeles para CODEX, nodos de red para KUNTUR). `ProjectDetail`: diálogo con foco atrapado, bloqueo de scroll, cierre con Escape, botón y clic fuera; animación de entrada con `transform/opacity`.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: add projects section with featured project and shareable detail view`

### Task 9: Teclado de skills en CSS 3D

**Files:**
- Create: `src/app/data/skills.ts`, `src/app/components/skills/SkillsKeyboard.tsx`, `skills-keyboard.css`, `skills.test.tsx`
- Modify: `src/app/i18n/translations.ts` (`skillItems[id]` con frase corta en 4 idiomas)

**Interfaces:**
- Produces: `interface Skill { id: string; label: string; hotkey: string; color: string; icon: ReactNode }`; `SKILLS: Skill[]` (18 teclas: Python, Java, TypeScript, JavaScript, C#, React, Angular, Next.js, Spring Boot, Tailwind, SQLite, PostgreSQL, Docker, RabbitMQ, Kafka, AWS, Git, Unity, Cisco — elegir 18 de estas 19; `hotkey` única, una letra); `<SkillsKeyboard />` exportado desde un archivo propio para poder sustituirlo.

- [ ] **Step 1: Pruebas que fallan:**
  - Hay `SKILLS.length` botones, cada uno con nombre accesible = `label`; `hotkey` únicas.
  - `ArrowRight` mueve el foco a la tecla siguiente en la fila; `ArrowDown` a la de abajo (roving tabindex: solo una tecla con `tabIndex=0`).
  - Pulsar físicamente la `hotkey` de React (con foco en `body`) marca esa tecla `data-pressed="true"` y muestra su frase en una región `aria-live="polite"`.
  - Pulsar la misma letra con foco en un `<input>` o con el menú abierto (`document.body.dataset.menuOpen === 'true'`) **no** cambia nada.
  - Teclas modificadoras (`ctrl`/`meta`/`alt`) se ignoran.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Contenedor con `perspective: 1200px`, grid rotado `rotateX(55deg) rotateZ(-45deg)` en ≥ 768 px; en móvil grid 2D de 3–4 columnas con rotación reducida (`rotateX(20deg)`) y sin overflow. Cada tecla: cara superior + laterales (pseudo-elementos) con el color de la tecla, sombra; al presionar `translateZ(-8px)` 120 ms. Título "SKILLS" + hint de `skills.hint`. Iconos: `lucide-react` o SVG inline simple; sin dependencias de iconos nuevas.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: add interactive CSS 3D skills keyboard`

### Task 10: Sobre mí, Experiencia y Testimonios

**Files:**
- Create: `src/app/components/about/{AboutSection,CountUp}.tsx`, `src/app/components/experience/ExperienceSection.tsx`, `src/app/components/testimonials/TestimonialsSection.tsx`, `sections.test.tsx`

**Interfaces:**
- Consumes: textos existentes de `experience.*` y `testimonials.*`, `PROJECTS.length`, `SKILLS.length`.
- Produces: `<CountUp to: number suffix?: string />` (anima de 0 a `to` al entrar en pantalla, 1.2 s); las tres secciones.

- [ ] **Step 1: Pruebas que fallan:**
  - `CountUp` con movimiento reducido muestra `to` de inmediato.
  - `AboutSection` muestra exactamente las cifras `6` (proyectos), `385` (tests en CLINICAN) y `SKILLS.length`; no aparece `531` ni `270` en ella.
  - `ExperienceSection` renderiza los ítems de la línea de tiempo existentes, sin los grupos de tecnologías.
  - `TestimonialsSection` renderiza los 3 testimonios con nombre y rol.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Timeline con línea vertical `scaleY` ligada a `scrollYProgress` de la sección (completa con movimiento reducido). Testimonios como tarjetas ligeramente rotadas y apiladas que se enderezan con hover/foco; en móvil, lista vertical sin rotación.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: add about, experience and testimonials sections`

### Task 11: Contacto y footer

**Files:**
- Create: `src/app/components/contact/{ContactSection,CopyEmailButton,Footer}.tsx`, `contact.test.tsx`

**Interfaces:**
- Consumes: `CONTACT`, `toast` de `sonner`.
- Produces: `<CopyEmailButton email: string />`, `<ContactSection />`, `<Footer />`.

- [ ] **Step 1: Pruebas que fallan:**
  - Clic en copiar llama a `navigator.clipboard.writeText(CONTACT.email)` y muestra toast `contact.copied`.
  - Con `navigator.clipboard` indefinido, o `writeText` rechazado: toast `contact.copyFailed` que incluye el email, sin lanzar.
  - Existe un enlace `mailto:` con el email, enlaces a GitHub y LinkedIn y el botón de CV con `download`.
  - No existe ningún `<form>` ni `<textarea>` en la sección.
- [ ] **Step 2:** FAIL.
- [ ] **Step 3: Implementar.** Titular gigante `contact.title` ("¿Hablamos?") en `font-display`, email grande con botón copiar, CTA `writeEmail` en lima. Footer con monograma, enlaces y año dinámico.
- [ ] **Step 4:** PASS.
- [ ] **Step 5: Commit** `feat: replace fake contact form with copyable email and links`

### Task 12: Ensamblado, limpieza final y verificación

**Files:**
- Modify: `src/app/OnePage.tsx`, `src/app/App.tsx`
- Delete: `src/app/pages/*`, componentes viejos de `src/app/components/*.tsx` reemplazados
- Create: `e2e/smoke.mjs`; script `e2e` en `package.json` (`node e2e/smoke.mjs`, levanta `vite preview`)

**Interfaces:**
- Consumes: todas las secciones anteriores y `SECTION_IDS`.

- [ ] **Step 1:** `OnePage` renderiza las secciones con los ids de `SECTION_IDS` en el orden del spec, entradas de sección con `opacity`+`translateY(24px)` (solo opacidad con movimiento reducido), `Toaster` con estilos de tokens. Quitar el `scrollTo(0,0)` forzado salvo que no haya `?proyecto=`.
- [ ] **Step 2:** `grep -rnE "#22C55E|#3B82F6|#0F172A|#F9FAFB|#9CA3AF" src` → sin resultados. `npx vitest run` → todo PASS. `npm run build` → OK.
- [ ] **Step 3: Escribir `e2e/smoke.mjs`** con Playwright (chromium preinstalado): a 375, 768, 1440 px en temas oscuro y claro, `document.documentElement.scrollWidth <= innerWidth`; cero errores en consola; abrir `/?proyecto=clinican` muestra el diálogo; `/?proyecto=foo` no; con `reducedMotion: 'reduce'` la página carga sin errores; guardar capturas en `e2e/screenshots/` (en `.gitignore`).
- [ ] **Step 4:** `npm run e2e` → PASS.
- [ ] **Step 5: Lighthouse móvil** sobre `vite preview`: `npx lighthouse http://localhost:4173 --chrome-path=/opt/pw-browsers/chromium --chrome-flags="--headless --no-sandbox" --only-categories=performance,accessibility --form-factor=mobile --output=json` → Performance ≥ 90, Accessibility ≥ 95, CLS < 0.05. Si no se alcanza, corregir (imágenes, fuentes con `font-display: swap`, división de código) y repetir.
- [ ] **Step 6: Commit** `feat: assemble redesigned one-page portfolio`
