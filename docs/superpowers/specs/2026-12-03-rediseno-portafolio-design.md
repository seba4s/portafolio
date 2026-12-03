# Rediseño del portafolio — Documento de diseño

Fecha: 2026-12-03 · Repo: `seba4s/portafolio`

## 1. Intención y por qué

El portafolio es para **entrevistadores y reclutadores técnicos**. Al terminar de verlo
(típicamente 1–3 minutos, casi siempre en escritorio, a veces en celular) deben pensar:
**"este dev es esmerado, cuida cada detalle"**.

No tiene que ser serio ni aburrido: debe ser **creativo y llamar la atención**, pero la
creatividad tiene que *demostrar oficio* (fluidez, precisión, rendimiento), nunca estorbar.

Además del rediseño visual, se agregan los proyectos nuevos del semestre con descripción,
stack, cifras y links.

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- Interfaz y lenguaje visual totalmente nuevos, más interactivos: parallax, cursor reveal,
  scroll suave, microinteracciones.
- Color principal nuevo: lima fluor estilo VR46.
- Sección de proyectos con 7 proyectos; CLINICAN destacado.
- Sección de skills como "teclado" 3D interactivo.
- En < 10 s el visitante sabe quién es Sebastián, qué hace y dónde ver sus proyectos.

**No-objetivos**
- No hay backend, CMS ni base de datos.
- No se migra de framework (ni Next.js ni Astro).
- No hay modelos 3D reales (Three.js / R3F / Spline) en esta versión.

**Anti-objetivos** (aunque "funcione", sería un fracaso)
- Animaciones que van a tirones o lentas en un celular de gama media.
- Efectos que tapan o retrasan el acceso al contenido (nombre, proyectos, contacto).
- Lima usado en todo: debe ser acento, no fondo dominante.
- Texto con contraste insuficiente, o interacciones solo con mouse sin alternativa táctil/teclado.
- Saltos de layout al cargar (CLS visible).

## 3. Restricciones

- Stack existente: React 18 + Vite 6 + Tailwind CSS 4 + `motion` 12 + `react-router` 7,
  i18n propio (`src/app/i18n/translations.ts`) con **4 idiomas: es, en, pt, fr**, y tema
  claro/oscuro (`src/app/context/theme-context.tsx`).
- Página única (`src/app/OnePage.tsx`) con secciones por id para la navbar.
- CV en `public/Sebastian Lopez CV.pdf` (se mantiene el botón de descarga).
- Solo hay acceso al repo `portafolio`; datos de los demás proyectos vienen del documento
  "Proyectos finales del semestre" que entregó el usuario, copiado en
  `docs/superpowers/specs/2026-12-03-proyectos-fuente.md` (sin el link a la doc de KUNTUR).
  **Es la única fuente para la vista de detalle**: no se inventa arquitectura ni cifras.
- La documentación de KUNTUR contiene credenciales: **no se enlaza**.

## 4. Enfoques considerados

| Enfoque | Qué es | Trade-off |
|---|---|---|
| **A. Evolucionar el stack actual** ✅ elegido | React + Vite + Tailwind + `motion`, + Lenis para scroll suave; teclado en CSS 3D; limpieza de dependencias sin uso | Rápido, fluido en móvil, reutiliza el código. El teclado no rota libremente como un modelo 3D real |
| B. A + React Three Fiber | Teclado como modelo 3D real con luces y sombras | Más "wow", pero +600 KB, riesgo de lag en móvil, mucho más trabajo |
| C. Migrar a Next.js / Astro | Reescritura con SSR/SSG | Beneficio de SEO irrelevante para una página única; rehacer todo sin mejora visible |

**Elegido: A**, por el usuario. Razón: lo que transmite "detalles pulidos" es que todo vaya
fluido en cualquier dispositivo. El teclado queda aislado en un componente para poder
cambiarlo a la versión B en el futuro sin tocar lo demás.

## 5. Decisiones tomadas por el usuario

- Audiencia: entrevistadores de trabajo; mensaje: esmerado, detalles pulidos, creativo.
- Color: lima fluor tipo VR46; paleta "Racing" (negro + lima + blanco hueso).
- Proyecto destacado: **CLINICAN**.
- Enfoque técnico: **A**.
- Referencias: (1) teclado de skills con teclas 3D de colores y hint "press a key";
  (2) portafolio editorial con foto grande, cartas/fotos apiladas que reaccionan al cursor,
  botones píldora "Menú" / "Contacto".

## 6. Sistema visual

### Paleta (tokens CSS en `theme.css`, nunca hex sueltos en componentes)

| Token | Oscuro (principal) | Claro | Uso |
|---|---|---|---|
| `--bg` | `#0B0B0C` | `#F4F1EA` | Fondo (≈60%) |
| `--surface` | `#151517` | `#FFFFFF` | Tarjetas, paneles (≈30%) |
| `--fg` | `#F2F2EC` | `#0B0B0C` | Texto principal |
| `--fg-muted` | `#9A9A92` | `#55554F` | Texto secundario |
| `--accent` | `#D4FF00` | `#D4FF00` (fondos/botones) | Acento (≈10%): CTA, cursor, palabras clave |
| `--accent-text` | `#D4FF00` | `#587000` | Acento usado *como texto* (en claro, versión oliva por contraste) |
| `--on-accent` | `#0B0B0C` | `#0B0B0C` | Texto sobre lima: siempre negro |
| `--accent-2` | `#FF5A1F` | `#E84A10` | Opcional, muy escaso (guiño racing: un detalle, un hover) |
| `--border` | `rgba(242,242,236,.10)` | `rgba(11,11,12,.10)` | Bordes |

Reglas: lima nunca como texto sobre fondo claro; contraste AA mínimo en todo el texto;
se reemplazan todas las apariciones de `#22C55E`, `#3B82F6`, `#0F172A`, `#F9FAFB`,
`#9CA3AF` por tokens.

### Tipografía
Display grande y con carácter para nombre y títulos (p. ej. una grotesca condensada/bold
tipo "Space Grotesk" / "Clash Display" de licencia libre) + una sans legible para cuerpo
(p. ej. "Inter"). Fuente monoespaciada para cifras y etiquetas de stack. *Elección exacta
de familias: del constructor*, respetando que sean libres y autoalojadas o de Google Fonts
con `font-display: swap`.

### Movimiento
- Scroll suave con Lenis; parallax e interacciones con `motion` (`useScroll`,
  `useTransform`, `useSpring`).
- Solo se animan `transform` y `opacity` (y `clip-path`/`mask` para el reveal).
- Duraciones cortas (150–300 ms microinteracciones, 500–800 ms entradas de sección),
  easing suave consistente.
- `prefers-reduced-motion`: sin parallax ni Lenis, entradas solo con opacidad, reveal
  sustituido por imagen estática.
- Cursor personalizado (punto lima que crece sobre elementos interactivos) **solo** en
  dispositivos con puntero fino (`(pointer: fine)`); en táctil, cursor nativo.

## 7. Estructura de la página

Orden: **Hero → Sobre mí → Proyectos → Skills → Experiencia → Testimonios → Contacto → Footer.**

```
┌──────────────────────────────────────────────┐
│ [SL]                     (Menú ●) (Contacto →)│  navbar píldoras flotantes
│                                              │
│   SEBASTIÁN                ┌──────────┐      │
│   LÓPEZ  ←parallax         │  foto    │      │  cursor reveal sobre la foto
│   Software Developer       │ (reveal) │      │
│   [Ver proyectos] [CV]     └──────────┘      │
│                         scroll ↓             │
└──────────────────────────────────────────────┘
```

### 7.1 Navbar
Logo/monograma + píldoras "Menú" y "Contacto" (referencia 2). "Menú" abre un overlay a
pantalla completa con las secciones grandes, idioma y tema. Se esconde al bajar y aparece
al subir. Indica la sección activa.

### 7.2 Hero
- Nombre en tipografía display enorme, con capas en parallax a distinta velocidad.
- **Cursor reveal:** se ven dos fotos superpuestas (p. ej. `sebas.jpg` y
  `fotodeperfil2.jpg`, o foto + versión estilizada); un círculo que sigue al cursor revela la
  segunda a través de una máscara.
- En táctil: el reveal se anima solo en loop suave, o responde a arrastrar el dedo.
- CTA: "Ver proyectos" (lima) y "Descargar CV" (contorno).

### 7.3 Sobre mí
Texto breve, cifras clave con contador animado al entrar en pantalla. **Solo cifras que no
atribuyan trabajo ajeno** (*decisión propia*): p. ej. "7 proyectos", "385 tests en CLINICAN",
número de tecnologías del teclado. Nunca sumar tests de proyectos en equipo. Se reutiliza el contenido actual adaptado.

### 7.4 Proyectos (sección protagonista)
- **CLINICAN destacado** arriba: tarjeta grande, a ancho completo, con preview e
  interacción de profundidad (tilt / parallax interno con el cursor).
- Los demás en grid, en este orden: StreamChat, Consumo de Energía, Pulso, ONE GAME,
  CODEX, KUNTUR.
- **Cada tarjeta:** imagen/portada, nombre, problema en una línea, 2–3 cifras fuertes,
  stack en etiquetas, rol del usuario, links (repo / demo).
- **Vista de detalle** al hacer clic (panel/modal; se abre con query param
  `?proyecto=<slug>` vía `history.pushState`, para que Escape y el botón atrás cierren y el
  link se pueda compartir sin depender de un fallback SPA del hosting — *decisión del
  constructor-diseñador*): qué hace, arquitectura, decisiones técnicas, cifras, stack completo,
  rol, links.
- Datos de proyectos en un archivo de datos tipado (p. ej. `src/app/data/projects.ts`),
  con los textos traducibles en `translations.ts`.

Contenido por proyecto (fuente: documento del usuario):

| Proyecto | Línea de problema | Cifras | Stack | Rol | Links |
|---|---|---|---|---|---|
| CLINICAN ★ | Agenda de escritorio sin internet para una peluquería canina real, con recordatorios por WhatsApp | 385 tests · CI Windows+Ubuntu · ~10k líneas | Python, PySide6/QML, SQLite, WhatsApp Business API, pytest, GitHub Actions | Autor único (proyecto integrador de Arquitectura de Software) | github.com/seba4s/Clinican |
| StreamChat | Chat grupal en tiempo real con "está escribiendo…" sobre microservicios | 7 microservicios · 531 tests · 100/100 mensajes en orden con caída de réplica | Java 17, Spring Boot, RabbitMQ, Kafka, PostgreSQL, Docker, Nginx, AWS EC2 | **Pendiente** | github.com/juangallardo19/Stream-Chat |
| Consumo de Energía | Pipeline de datos para hallar ahorro en el consumo eléctrico de un hogar (2006–2010) | 2,07 M filas · 46 validaciones · 3 hipótesis ANOVA | Scrapy, PySpark, SQLite/Parquet, Power BI (DAX), SciPy, Angular + GSAP | Equipo de 3 (Grupo 7); rol individual **pendiente** | github.com/juangallardo19/Consumo_Energia_Residencial |
| Pulso | App web de bienestar estudiantil: check-in diario, estadísticas, respiración guiada | 22 pantallas · ~270 tests | Angular 21, TypeScript, Signals, Vitest | Equipo de 3; hizo check-in diario, inicio y Bienestar U con sus pruebas | github.com/juangallardo19/Pulso |
| ONE GAME | (Se mantiene el texto actual) | — | Next.js 15, TypeScript, Tailwind, IA | (actual) | repo + demo actuales |
| CODEX | Videojuego 2D de acción: un antivirus humanoide recorre el ciberespacio | 54 scripts C# · 5 mejoras · 8 tutoriales | Unity 6, C#, URP 2D | Equipo de 3 | github.com/seba4s/codex |
| KUNTUR | Red corporativa de 5 ciudades con OSPF, servicios y 4G | 5 sedes · OSPF · anillo | Cisco Packet Tracer, Cisco IOS, OSPF, DHCP, SMTP/POP3 | Diseño de la red | **Sin link** (credenciales en la doc) |

### 7.5 Skills — teclado CSS 3D
- Grid isométrico de teclas (CSS `transform: rotateX/rotateZ` + `perspective`), cada una con
  el logo de una tecnología y un color propio; título "SKILLS" + hint "(pulsa una tecla)".
- Hover / clic / tecla física: la tecla se hunde (translateZ + sombra) y muestra el nombre
  y una frase corta de la tecnología.
- Teclas derivadas de los proyectos: Python, Java, TypeScript, JavaScript, C#, React,
  Angular, Next.js, Spring Boot, Tailwind, PySpark, SQLite/PostgreSQL, Docker, RabbitMQ,
  Kafka, AWS, Git, Unity, Power BI, Cisco (selección final ~16–24 teclas: del constructor).
- Accesible: cada tecla es un `button` con nombre; navegable con Tab y flechas.
- En móvil: grid 2D más plano (o rotación reducida) que quepa sin scroll horizontal.
- Componente aislado (`SkillsKeyboard`) para poder sustituirlo por R3F en el futuro.

### 7.6 Experiencia
Timeline vertical con línea que se "dibuja" con el scroll. Se reutiliza el contenido actual.
Los grupos de tecnologías que hoy viven aquí pasan al teclado de Skills.

### 7.7 Testimonios
Se mantiene el contenido actual con el nuevo estilo (tarjetas apiladas que reaccionan al
cursor, guiño a la referencia 2).

### 7.8 Contacto y footer
Llamado grande ("¿Hablamos?"), email copiable con un clic (toast de confirmación),
botón "Escribir correo" (`mailto:`), links a GitHub/LinkedIn, botón CV.
**El formulario actual se elimina** (decisión del usuario): hoy simula el envío y no manda
nada; no se conecta a ningún servicio externo.

## 8. i18n
Todos los textos nuevos en **es, en, pt y fr**. Español y inglés redactados con cuidado;
portugués y francés traducidos a partir de ellos. Nombres de tecnologías y de proyectos
sin traducir.

## 9. Calidad, rendimiento y accesibilidad (criterios de aceptación)
- Lighthouse móvil: Performance ≥ 90, Accessibility ≥ 95, CLS < 0.05.
- 60 fps en scroll y parallax en escritorio; sin tirones evidentes en móvil.
- Funciona de 375 px a 1440 px+ sin scroll horizontal.
- Todo navegable con teclado, foco visible (anillo lima).
- `prefers-reduced-motion` respetado (ver §6).
- Imágenes optimizadas (WebP/AVIF, tamaños adecuados, `loading="lazy"` fuera del hero);
  `fotodeperfil.jpg` de la raíz (1,5 MB) no se usa tal cual.
- Se eliminan dependencias sin uso (MUI, Radix y demás de `components/ui` que no se
  importen), comprobando que el build siga pasando.

## 10. Lo que queda al constructor
- Familias tipográficas exactas (con las restricciones de §6).
- Selección final de teclas y colores de cada tecla.
- Curvas de easing y duraciones exactas dentro de los rangos.
- Forma exacta de la vista de detalle (modal vs. panel lateral) y del menú overlay.
- Portadas para proyectos sin captura: diseñarlas (composición gráfica con el nombre,
  colores de la paleta y elementos del dominio del proyecto).
- Cómo se divide el trabajo en commits.

## 11. Pendientes del usuario (no bloquean el inicio)
- Rol en StreamChat y rol individual en Consumo de Energía.
- Capturas/imágenes de cada proyecto (si no, se usan portadas diseñadas).
- Confirmar si CODEX entra aunque sea del semestre anterior (por defecto: sí).

## 12. Decisiones tomadas por el diseñador (revisar)
- Tokens de color y versión oliva `#587000` (contraste 4,99:1 sobre `#F4F1EA`).
- Cifras de "Sobre mí": solo atribuibles al usuario.
- Vista de detalle con `?proyecto=<slug>` + `history.pushState`.
- Orden de secciones y de proyectos (§7, §7.4).
- Testimonios y Experiencia se mantienen con contenido actual y nuevo estilo.
- Cursor personalizado solo con puntero fino; reveal automático en táctil.
