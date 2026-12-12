import { useLanguage } from '../context/language-context';

export const translations = {
  es: {
    nav: {
      menu: 'Menú',
      skills: 'Skills',
      language: 'Idioma',
      theme: 'Tema',
      close: 'Cerrar',
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      experience: 'Experiencia',
      testimonials: 'Testimonios',
      contact: 'Contacto',
    },
    language: {
      label: 'Idioma',
      es: 'Español',
      en: 'Inglés',
      pt: 'Portugués',
      fr: 'Francés',
    },
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
    },
    hero: {
      tagline: 'Interfaces cuidadas, código probado y detalles que se notan.',
      ctaProjects: 'Ver proyectos',
      ctaCv: 'Descargar CV',
      scrollHint: 'Desliza para explorar',
      intro: 'Hola, soy',
      role: 'Estudiante de Ingeniería de Software | Desarrollador Full Stack',
      quote: 'Dedicado a dominar el ecosistema digital a través del aprendizaje práctico.',
      projectsCta: 'Ver proyectos',
      contactCta: 'Contactar',
    },
    skills: {
      title: 'Skills',
      hint: '(pulsa una tecla)',
      keyboardLabel: "Teclado de skills",
      idle: "Elige una tecla para ver dónde usé cada tecnología.",
    },
    /** Frase corta por tecla de `SKILLS` (src/app/data/skills.ts), según el documento fuente de proyectos. */
    skillItems: {
      python: "CLINICAN, app de escritorio en Python con PySide6 y 385 pruebas con pytest.",
      java: "Java 17 en los microservicios de StreamChat, desarrollados en equipo.",
      typescript: "Código tipado en Pulso (Angular), ONE GAME (Next.js) y este portafolio.",
      javascript: "El frontend de StreamChat: JavaScript sin framework, conectado por WebSocket.",
      csharp: "CODEX, un juego 2D de acción en Unity, programado en C# en equipo.",
      unity: "Unity 6 con URP 2D en CODEX: tutorial, enemigos y sistema de mejoras.",
      react: "Este portafolio: React 18 con motion, Vite y Tailwind.",
      nextjs: "ONE GAME: réplica de UNO para 2 a 4 jugadores con bots, en Next.js 15.",
      angular: "En Pulso hice el check-in diario, el inicio y Bienestar U, con sus pruebas.",
      springboot: "Spring Boot 3 en StreamChat: WebSocket, RabbitMQ, Kafka y JPA.",
      tailwind: "Estilos de ONE GAME y de este portafolio, sobre tokens de diseño.",
      sqlite: "Base local de CLINICAN: 12 tablas con migraciones, funciona sin internet.",
      postgresql: "StreamChat guarda mensajes y estadísticas por grupo en PostgreSQL.",
      rabbitmq: "StreamChat entrega cada mensaje por RabbitMQ; si Kafka cae, el chat sigue.",
      docker: "Todo StreamChat se levanta con un solo Docker Compose.",
      kafka: "StreamChat audita mensajes y procesa eventos de escritura con Kafka.",
      aws: "StreamChat desplegado en AWS EC2, con Ubuntu, firewall y SSH solo con llave.",
      cisco: "KUNTUR: red de 5 sedes con OSPF, configurada en Cisco IOS (Packet Tracer).",
    },
    sections: {
      aboutTitle: 'Acerca de',
      aboutAccent: 'mí',
      projectsTitle: 'Mis',
      projectsAccent: 'Proyectos',
      projectsSubtitle: 'Una selección de proyectos que demuestran mis habilidades en desarrollo Full Stack',
      experienceTitle: 'Experiencia &',
      experienceAccent: 'Tecnologías',
      testimonialsTitle: 'Testimonios &',
      testimonialsAccent: 'Recomendaciones',
      testimonialsSubtitle: 'Lo que dicen quienes han trabajado conmigo',
      contactTitle: 'Contácta',
      contactAccent: 'me',
      contactSubtitle: '¿Tienes un proyecto en mente? Conversemos sobre cómo puedo ayudarte.',
    },
    about: {
      title: 'Sobre mí',
      body: 'Estudio Ingeniería de Software y desarrollo aplicaciones web de punta a punta. Me importan el código limpio, las pruebas y el trabajo en equipo. Busco un equipo donde seguir aprendiendo y aportar.',
      stats: {
        projects: 'Proyectos',
        tests: 'Tests en CLINICAN',
        skills: 'Skills',
      },
      card1Title: 'Colaboración efectiva',
      card1Text:
        'Orientado a la colaboración efectiva y al fortalecimiento de la dinámica de equipo, con enfoque en la comunicación clara y el trabajo conjunto para alcanzar objetivos comunes.',
      card2Title: 'Crecimiento profesional',
      card2Text:
        'Motivado por integrar equipos de desarrollo para aplicar mis conocimientos y crecer profesionalmente en entornos desafiantes que impulsen mi desarrollo técnico y personal.',
      card3Title: 'Aprendizaje continuo',
      card3Text:
        'Comprometido con el aprendizaje continuo y la excelencia en el desarrollo de software, manteniéndome actualizado con las últimas tecnologías y mejores prácticas del sector.',
      summaryTitle: 'Mi enfoque',
      summaryP1:
        'Como estudiante de Ingeniería de Software y desarrollador Full Stack, me apasiona crear soluciones digitales innovadoras que combinen funcionalidad, diseño y experiencia de usuario.',
      summaryP2:
        'Mi formación académica, combinada con proyectos prácticos, me ha permitido desarrollar habilidades técnicas sólidas en desarrollo web moderno, desde el frontend hasta el backend, utilizando tecnologías como React, JavaScript, Python y bases de datos.',
      summaryP3:
        'Creo firmemente en la importancia del código limpio, las mejores prácticas de desarrollo y el trabajo en equipo. Mi objetivo es contribuir a proyectos significativos donde pueda aplicar mis conocimientos, aprender de profesionales experimentados y seguir evolucionando como desarrollador.',
      summaryP4:
        'La disciplina, la curiosidad técnica y el compromiso con la excelencia son los pilares que guían mi desarrollo profesional en el ecosistema tecnológico.',
    },
    projects: {
      title: 'Proyectos',
      subtitle: 'Una selección de lo que he construido.',
      role: 'Rol',
      stack: 'Stack',
      repo: 'Código',
      demo: 'Demo',
      noLinks: 'Sin enlaces públicos',
      viewDetail: 'Ver detalle',
      highlights: 'Lo destacado',
      architecture: 'Arquitectura',
      close: 'Cerrar',
      oneGameDescription:
        'Es una réplica completa y fiel del clásico juego de cartas UNO, desarrollada con Next.js 15, TypeScript y Tailwind CSS. Incluye soporte para 2-4 jugadores (con IA para bots), todas las cartas especiales (+2, +4, Saltar, Invertir y Comodín), animaciones 3D suaves y un diseño visual espectacular con efecto glassmorphism y fondo galáctico.',
      featured: 'Destacado',
      typeLabel: 'Proyecto Full Stack',
      viewCode: 'Ver código',
      viewDemo: 'Ver demo',
      aiTag: 'IA',
    },
    projectItems: {
      clinican: {
        tagline: "Agenda de escritorio sin internet para una peluquería canina real, con recordatorios por WhatsApp",
        role: "Autor único",
        summary: "Programa de escritorio para Windows 11 que maneja la agenda de la peluquería canina de CLINICAN, Unidad Médica Veterinaria, sin necesidad de internet. Es mi proyecto integrador de Arquitectura de Software.",
        highlights: [
          "Cupos por franja (2 de máquina, 1 grande, 1 tijera y 1 complicado) contados en la misma transacción que crea el turno: dos personas no pueden tomar el último a la vez.",
          "Recordatorios por WhatsApp 24 horas y 1 hora antes del turno; si un envío falla, se reintenta a los 1, 5 y 15 minutos.",
          "Cada escritura queda en auditoría, con respaldo diario y al cerrar (se guardan los últimos 30).",
          "385 pruebas con pytest (regla de capas, concurrencia, rendimiento sobre cinco años de datos y funcionamiento sin red) e integración continua en Windows y Ubuntu."
        ],
        architecture: [
          "dominio/: reglas puras (agenda, cupos, estados, abonos, precios, teléfonos), sin base de datos ni red.",
          "datos/: conexión a SQLite, migraciones y repositorios; es el único lugar con SQL.",
          "servicios/: casos de uso como agenda, clientes, fichas, bandeja de recordatorios, respaldos y auditoría.",
          "adaptadores/: canales de notificación (archivo, consola, WhatsApp) e importación de Excel.",
          "interfaz/: presentadores en Python que llaman a los servicios y le pasan datos a QML, que solo dibuja.",
          "Una prueba automática verifica que el SQL solo esté en datos/ y la red solo en adaptadores/."
        ]
      },
      streamchat: {
        tagline: "Chat grupal en tiempo real con «está escribiendo…» sobre microservicios",
        role: "Desarrollo en equipo",
        summary: "Chat grupal en tiempo real con indicador de «está escribiendo…», construido como 7 microservicios Java que se comunican por RabbitMQ y Apache Kafka. Todo se levanta con Docker Compose y se desplegó en AWS.",
        highlights: [
          "El aviso de escritura desaparece unos 4 segundos después de dejar de teclear; en una prueba, 527 eventos de tecleo produjeron solo 44 transiciones gracias al debounce.",
          "Si se cae una réplica de chat_api, Nginx reintenta en la otra: en la prueba, 100 de 100 mensajes llegaron en orden.",
          "Si Kafka se cae, el mensaje espera en la cola de RabbitMQ y llega al volver.",
          "531 pruebas unitarias en unas 7.000 líneas de Java."
        ],
        architecture: [
          "7 servicios: chat_api, chat_backend, audit_bridge, analytics_service, typing_api, typing_processor y status_backend.",
          "El mensaje y el tecleo solo comparten el navegador y Nginx, que también hace de gateway.",
          "La auditoría sale del mismo RabbitMQ que entrega el mensaje, así que si Kafka se cae el chat sigue funcionando.",
          "typing_processor usa State, Strategy con Factory y Observer; los servicios siguen puertos y adaptadores.",
          "Docker Compose con 16 contenedores; despliegue en AWS EC2 t3.large con Ubuntu 24.04."
        ]
      },
      pulso: {
        tagline: "App web de bienestar estudiantil: check-in diario, estadísticas y respiración guiada",
        role: "Check-in diario, inicio y Bienestar U, con sus pruebas",
        summary: "App web de bienestar estudiantil hecha en Angular 21, en equipo de tres. Permite registrar un check-in diario, ver historial y estadísticas, programar recordatorios, hacer ejercicios de respiración y encontrar los servicios de Bienestar U.",
        highlights: [
          "Check-in diario de 6 pasos: ánimo, sueño, agua, ejercicio, estrés y resumen.",
          "Inicio con progreso del día, contador de agua, racha y alerta empática tras 3 días con ánimo «Muy mal».",
          "Bienestar U: servicios de la universidad con filtro por categoría y botón de contacto.",
          "39 archivos de prueba y unas 270 pruebas con Vitest, incluidas 4 de integración."
        ],
        architecture: [
          "Código separado en pages/ (22 pantallas), domain/ (componentes reutilizables por tema), models/ (interfaces y funciones compartidas, como el cálculo de racha) y guards/.",
          "Estado con Signals y formularios reactivos; los componentes se comunican con @Input y @Output.",
          "Dos guards en Angular Router: 18 rutas exigen sesión y 4 solo se abren sin sesión.",
          "Datos en JSON en localStorage, con un bloque por cuenta; no hay servidor."
        ]
      },
      "one-game": {
        tagline: "Réplica del clásico juego de cartas UNO para 2-4 jugadores, con bots",
        role: "Proyecto Full Stack",
        summary: "Es una réplica completa y fiel del clásico juego de cartas UNO, desarrollada con Next.js 15, TypeScript y Tailwind CSS. Incluye soporte para 2-4 jugadores (con IA para bots), todas las cartas especiales (+2, +4, Saltar, Invertir y Comodín), animaciones 3D suaves y un diseño visual espectacular con efecto glassmorphism y fondo galáctico.",
        highlights: [
          "Soporte para 2-4 jugadores, con IA para los bots.",
          "Todas las cartas especiales: +2, +4, Saltar, Invertir y Comodín.",
          "Animaciones 3D suaves y diseño con efecto glassmorphism y fondo galáctico."
        ],
        architecture: []
      },
      codex: {
        tagline: "Videojuego 2D de acción: un antivirus humanoide recorre el ciberespacio",
        role: "Equipo de 3",
        summary: "Videojuego 2D de acción, aventura y disparos hecho en Unity 6, en equipo de tres. El protagonista es CÓDIGO-7, un antivirus humanoide que recorre un ciberespacio, guiado por LUMA, contra el antagonista ERASER-Ω.",
        highlights: [
          "Movimiento con correr, saltar, agacharse y dash con invencibilidad breve; teclado y gamepad.",
          "Cuatro tipos de enemigos: estático, de patrulla, que dispara proyectiles y cuerpo a cuerpo.",
          "5 mejoras de hasta 5 niveles, compradas con los datos recolectados.",
          "8 escenas de tutorial y el Nivel 1 (Disco Duro), con hasta 5 ranuras de guardado."
        ],
        architecture: [
          "Unas 5.600 líneas de C# en 54 scripts, organizados en Player, Enemies, Upgrades, UI, Systems, Tutorial e Interactables.",
          "Singletons persistentes entre escenas (TutorialManager y DataManager) y eventos de Unity para avisar cuando se recolecta un dato.",
          "Mejoras como ScriptableObjects, uno por mejora; PlayerPrefs para las ranuras de guardado, la moneda y los niveles de mejora.",
          "Input System con acciones creadas por código; gráficos con Universal Render Pipeline 2D."
        ]
      },
      kuntur: {
        tagline: "Red corporativa de 5 ciudades con OSPF, servicios y 4G",
        role: "Diseño de la red",
        summary: "Red corporativa de KUNTUR Logística para cinco ciudades, simulada en Cisco Packet Tracer 9.0.1 y configurada con Cisco IOS por línea de comandos. Primero fue lineal y luego pasó a topología en anillo, por pedido del profesor.",
        highlights: [
          "OSPF entre las cinco sedes, con redistribución de rutas estáticas.",
          "Servidores independientes por ciudad, con página web corporativa y correo (SMTP y POP3).",
          "Red inalámbrica con puntos de acceso y torres celulares 4G con su Central Office y subred propia en cada ciudad, más cámaras de vigilancia IoT.",
          "En la versión final, IP y gateway estáticos en todos los dispositivos (al inicio se usaba DHCP)."
        ],
        architecture: [
          "Topología: primero lineal, cada ciudad unida a la más cercana por presupuesto; luego en anillo.",
          "Enlaces WAN seriales entre los routers de las cinco ciudades, por ejemplo R-MOCOA, R-CALI y R-ARMENIA.",
          "Direccionamiento: LAN de clase B y WAN de clase A.",
          "Protocolos: OSPF, DHCP, DNS, HTTP, SMTP y POP3."
        ]
      }
    },
    projectMetrics: {
      tests: "tests",
      ciWinUbuntu: "Windows + Ubuntu",
      linesOfCode: "líneas de código",
      microservices: "microservicios",
      orderedMessages: "mensajes en orden con una réplica caída",
      screens: "pantallas",
      csharpScripts: "scripts C#",
      upgrades: "mejoras",
      tutorials: "tutoriales",
      sites: "sedes",
      routing: "enrutamiento",
      ringTopology: "Topología en anillo"
    },
    experience: {
      title: 'Experiencia',
      timelineTitle: 'Trayectoria',
      stackTitle: 'Stack tecnológico',
      stackIntro: 'Dominio de tecnologías modernas para el desarrollo de aplicaciones web completas y escalables.',
      groupFrontend: 'Frontend',
      groupBackendData: 'Backend y datos',
      groupTools: 'Herramientas',
      timeline1Title: 'Ingeniería de Software',
      timeline1Org: 'Universidad',
      timeline1Period: '2024-Actual',
      timeline1Description: 'Formación académica en desarrollo de software, algoritmos, estructuras de datos y arquitectura de sistemas.',
      timeline2Title: 'Desarrollador Frontend',
      timeline2Org: 'Proyecto académico',
      timeline2Period: '2024',
      timeline2Description: 'Desarrollo de interfaces de usuario modernas utilizando React y Tailwind CSS para proyectos universitarios.',
      timeline3Title: 'Desarrollador Full Stack',
      timeline3Org: 'Freelance',
      timeline3Period: '2024',
      timeline3Description: 'Desarrollo de aplicaciones web completas para clientes locales, desde la concepción hasta el despliegue.',
    },
    testimonials: {
      title: 'Testimonios',
      subtitle: 'Lo que dicen quienes han trabajado conmigo.',
      role1: 'Compañero de equipo - Universidad',
      text1:
        'Tuve el placer de trabajar con Sebastian en el desarrollo de ONE GAME y otros proyectos universitarios. Su habilidad para resolver problemas complejos, su dedicación al código limpio y su capacidad de trabajo en equipo son excepcionales. Sebastian siempre aporta ideas innovadoras y se compromete al 100% con cada proyecto. Es un desarrollador talentoso y un excelente compañero de equipo.',
      role2: 'Jefa - Veterinaria Clinican',
      text2:
        'Sebastian se encargó de manera excepcional de la administración de nuestra base de datos y del desarrollo de la página principal de nuestra veterinaria Clinican. Su trabajo en el sistema de gestión de mascotas para el servicio de peluquería fue impecable, demostrando profesionalismo, responsabilidad y gran capacidad técnica. Es un desarrollador confiable y comprometido con la excelencia.',
      role3: 'Colaborador - Proyectos universitarios',
      text3:
        'Colaborar con Sebastian en diversos proyectos universitarios ha sido una experiencia muy valiosa. Su profesionalismo, conocimiento técnico y habilidad para trabajar bajo presión lo destacan. Siempre está dispuesto a compartir su conocimiento y apoyar al equipo. Su enfoque metódico y atención al detalle garantizan resultados de alta calidad en cada proyecto.',
    },
    contact: {
      title: '¿Hablamos?',
      subtitle: 'Escríbeme y conversamos sobre tu proyecto o tu equipo.',
      copyEmail: 'Copiar email',
      copied: '¡Copiado!',
      copyFailed: 'No se pudo copiar',
      writeEmail: 'Escribir email',
      downloadCv: 'Descargar CV',
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Email',
      emailPlaceholder: 'tu@email.com',
      message: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre tu proyecto...',
      send: 'Enviar mensaje',
      location: 'Ubicación',
      phone: 'Teléfono',
      country: 'Colombia',
      success: '¡Mensaje enviado correctamente! Te contactaré pronto.',
    },
    footer: {
      madeWith: 'Hecho con',
      by: 'por',
      rights: 'Todos los derechos reservados',
      downloadCv: 'Descargar CV',
    },
  },
  en: {
    nav: {
      menu: 'Menu',
      skills: 'Skills',
      language: 'Language',
      theme: 'Theme',
      close: 'Close',
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      testimonials: 'Testimonials',
      contact: 'Contact',
    },
    language: {
      label: 'Language',
      es: 'Spanish',
      en: 'English',
      pt: 'Portuguese',
      fr: 'French',
    },
    theme: {
      light: 'Light',
      dark: 'Dark',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    hero: {
      tagline: 'Polished interfaces, tested code and details you can feel.',
      ctaProjects: 'View projects',
      ctaCv: 'Download CV',
      scrollHint: 'Scroll to explore',
      intro: 'Hi, I am',
      role: 'Software Engineering Student | Full Stack Developer',
      quote: 'Committed to mastering the digital ecosystem through practical learning.',
      projectsCta: 'View projects',
      contactCta: 'Contact',
    },
    skills: {
      title: 'Skills',
      hint: '(press a key)',
      keyboardLabel: "Skills keyboard",
      idle: "Pick a key to see where I used each technology.",
    },
    /** Frase corta por tecla de `SKILLS` (src/app/data/skills.ts), según el documento fuente de proyectos. */
    skillItems: {
      python: "CLINICAN, a Python desktop app with PySide6 and 385 pytest tests.",
      java: "Java 17 across the StreamChat microservices, built as a team.",
      typescript: "Typed code in Pulso (Angular), ONE GAME (Next.js) and this portfolio.",
      javascript: "StreamChat's frontend: framework-free JavaScript over WebSocket.",
      csharp: "CODEX, a 2D action game in Unity, programmed in C# as a team.",
      unity: "Unity 6 with URP 2D in CODEX: tutorial, enemies and an upgrade system.",
      react: "This portfolio: React 18 with motion, Vite and Tailwind.",
      nextjs: "ONE GAME: a UNO replica for 2 to 4 players with bots, in Next.js 15.",
      angular: "In Pulso I built the daily check-in, home and Bienestar U, with their tests.",
      springboot: "Spring Boot 3 in StreamChat: WebSocket, RabbitMQ, Kafka and JPA.",
      tailwind: "Styling for ONE GAME and this portfolio, built on design tokens.",
      sqlite: "CLINICAN's local database: 12 tables with migrations, works offline.",
      postgresql: "StreamChat stores messages and per-group stats in PostgreSQL.",
      rabbitmq: "StreamChat delivers every message through RabbitMQ; if Kafka fails, chat keeps going.",
      docker: "The whole StreamChat stack starts with a single Docker Compose.",
      kafka: "StreamChat audits messages and processes typing events with Kafka.",
      aws: "StreamChat deployed on AWS EC2, with Ubuntu, a firewall and key-only SSH.",
      cisco: "KUNTUR: a 5-site network with OSPF, configured in Cisco IOS (Packet Tracer).",
    },
    sections: {
      aboutTitle: 'About',
      aboutAccent: 'me',
      projectsTitle: 'My',
      projectsAccent: 'Projects',
      projectsSubtitle: 'A selection of projects that demonstrate my Full Stack development skills',
      experienceTitle: 'Experience &',
      experienceAccent: 'Technologies',
      testimonialsTitle: 'Testimonials &',
      testimonialsAccent: 'Recommendations',
      testimonialsSubtitle: 'What people say after working with me',
      contactTitle: 'Contact',
      contactAccent: 'me',
      contactSubtitle: 'Do you have a project in mind? Let us talk about how I can help you',
    },
    about: {
      title: 'About me',
      body: 'I study Software Engineering and build web applications end to end. I care about clean code, testing and teamwork. I am looking for a team where I can keep learning and contribute.',
      stats: {
        projects: 'Projects',
        tests: 'Tests in CLINICAN',
        skills: 'Skills',
      },
      card1Title: 'Effective collaboration',
      card1Text:
        'Focused on effective collaboration and stronger team dynamics, with clear communication and joint work to achieve shared goals.',
      card2Title: 'Professional growth',
      card2Text:
        'Motivated to join development teams, apply my knowledge, and grow professionally in challenging environments that strengthen my technical and personal development.',
      card3Title: 'Continuous learning',
      card3Text:
        'Committed to continuous learning and excellence in software development, staying current with modern technologies and industry best practices.',
      summaryTitle: 'My approach',
      summaryP1:
        'As a Software Engineering student and Full Stack developer, I am passionate about building innovative digital solutions that combine functionality, design, and user experience.',
      summaryP2:
        'My academic background, combined with practical projects, has helped me build solid technical skills in modern web development, from frontend to backend, using technologies such as React, JavaScript, Python, and databases.',
      summaryP3:
        'I strongly believe in clean code, development best practices, and teamwork. My goal is to contribute to meaningful projects where I can apply my knowledge, learn from experienced professionals, and continue evolving as a developer.',
      summaryP4:
        'Discipline, technical curiosity, and commitment to excellence are the pillars that guide my professional growth in the technology ecosystem.',
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of what I have built.',
      role: 'Role',
      stack: 'Stack',
      repo: 'Code',
      demo: 'Demo',
      noLinks: 'No public links',
      viewDetail: 'View details',
      highlights: 'Highlights',
      architecture: 'Architecture',
      close: 'Close',
      oneGameDescription:
        'A complete and faithful recreation of the classic UNO card game, built with Next.js 15, TypeScript, and Tailwind CSS. It includes support for 2-4 players (with bot AI), all special cards (+2, +4, Skip, Reverse, and Wild), smooth 3D animations, and a striking visual design with a glassmorphism effect and galactic background.',
      featured: 'Featured',
      typeLabel: 'Full Stack Project',
      viewCode: 'View code',
      viewDemo: 'View demo',
      aiTag: 'AI',
    },
    projectItems: {
      clinican: {
        tagline: "Offline desktop scheduler for a real dog grooming shop, with WhatsApp reminders",
        role: "Sole author",
        summary: "Windows 11 desktop program that manages the appointment book of the dog grooming shop at CLINICAN, a veterinary medical unit, with no internet connection needed. It is my capstone project for Software Architecture.",
        highlights: [
          "Slot capacity per time block (2 machine, 1 large, 1 scissors and 1 complicated) is counted in the same transaction that creates the appointment, so two people cannot take the last one at once.",
          "WhatsApp reminders 24 hours and 1 hour before the appointment; if a send fails, it is retried after 1, 5 and 15 minutes.",
          "Every write is audited, with a daily backup and one on close (the last 30 are kept).",
          "385 pytest tests (layer rule, concurrency, performance over five years of data and offline operation) and continuous integration on Windows and Ubuntu."
        ],
        architecture: [
          "dominio/: pure rules (schedule, capacity, states, deposits, prices, phone numbers), with no database or network.",
          "datos/: SQLite connection, migrations and repositories; the only place with SQL.",
          "servicios/: use cases such as schedule, clients, service records, reminder outbox, backups and audit.",
          "adaptadores/: notification channels (file, console, WhatsApp) and Excel import.",
          "interfaz/: Python presenters that call the services and pass data to QML, which only draws.",
          "An automated test checks that SQL lives only in datos/ and the network only in adaptadores/."
        ]
      },
      streamchat: {
        tagline: "Real-time group chat with a \"is typing…\" indicator, built on microservices",
        role: "Team development",
        summary: "Real-time group chat with an \"is typing…\" indicator, built as 7 Java microservices that communicate through RabbitMQ and Apache Kafka. Everything starts with Docker Compose and was deployed on AWS.",
        highlights: [
          "The typing notice disappears about 4 seconds after typing stops; in one test, 527 typing events produced only 44 transitions thanks to debounce.",
          "If a chat_api replica goes down, Nginx retries on the other one: in the test, 100 out of 100 messages arrived in order.",
          "If Kafka goes down, the message waits in the RabbitMQ queue and arrives when it is back.",
          "531 unit tests across roughly 7,000 lines of Java."
        ],
        architecture: [
          "7 services: chat_api, chat_backend, audit_bridge, analytics_service, typing_api, typing_processor and status_backend.",
          "The message flow and the typing flow share only the browser and Nginx, which also acts as the gateway.",
          "Auditing comes off the same RabbitMQ that delivers the message, so if Kafka goes down the chat keeps working.",
          "typing_processor uses State, Strategy with Factory and Observer; the services follow ports and adapters.",
          "Docker Compose with 16 containers; deployed on an AWS EC2 t3.large with Ubuntu 24.04."
        ]
      },
      pulso: {
        tagline: "Student wellbeing web app: daily check-in, statistics and guided breathing",
        role: "Daily check-in, home and Bienestar U, with their tests",
        summary: "Student wellbeing web app built with Angular 21, by a team of three. It lets users log a daily check-in, view history and statistics, schedule reminders, do breathing exercises and find the university's Bienestar U services.",
        highlights: [
          "6-step daily check-in: mood, sleep, water, exercise, stress and summary.",
          "Home screen with daily progress, water counter, streak and an empathetic alert after 3 days of \"Very bad\" mood.",
          "Bienestar U: university services with a category filter and a contact button.",
          "39 test files and about 270 tests with Vitest, including 4 integration tests."
        ],
        architecture: [
          "Code split into pages/ (22 screens), domain/ (reusable components by topic), models/ (shared interfaces and functions, such as the streak calculation) and guards/.",
          "State with Signals and reactive forms; components communicate through @Input and @Output.",
          "Two Angular Router guards: 18 routes require a session and 4 open only without one.",
          "Data stored as JSON in localStorage, one block per account; there is no server."
        ]
      },
      "one-game": {
        tagline: "Replica of the classic UNO card game for 2-4 players, with bots",
        role: "Full Stack Project",
        summary: "A complete and faithful recreation of the classic UNO card game, built with Next.js 15, TypeScript, and Tailwind CSS. It includes support for 2-4 players (with bot AI), all special cards (+2, +4, Skip, Reverse, and Wild), smooth 3D animations, and a striking visual design with a glassmorphism effect and galactic background.",
        highlights: [
          "Support for 2-4 players, with AI for the bots.",
          "All special cards: +2, +4, Skip, Reverse and Wild.",
          "Smooth 3D animations and a design with a glassmorphism effect and galactic background."
        ],
        architecture: []
      },
      codex: {
        tagline: "2D action game: a humanoid antivirus travels through cyberspace",
        role: "Team of 3",
        summary: "2D action, adventure and shooter game made in Unity 6 by a team of three. The protagonist is CÓDIGO-7, a humanoid antivirus who travels through cyberspace, guided by LUMA, against the antagonist ERASER-Ω.",
        highlights: [
          "Movement with running, jumping, crouching and a dash with brief invincibility; keyboard and gamepad.",
          "Four enemy types: static, patrolling, projectile-shooting and melee.",
          "5 upgrades of up to 5 levels each, bought with the data collected.",
          "8 tutorial scenes and Level 1 (Hard Drive), with up to 5 save slots."
        ],
        architecture: [
          "About 5,600 lines of C# in 54 scripts, organized into Player, Enemies, Upgrades, UI, Systems, Tutorial and Interactables.",
          "Singletons that persist across scenes (TutorialManager and DataManager) and Unity events to signal when a piece of data is collected.",
          "Upgrades as ScriptableObjects, one per upgrade; PlayerPrefs for save slots, currency and upgrade levels.",
          "Input System with actions created in code; graphics with the Universal Render Pipeline 2D."
        ]
      },
      kuntur: {
        tagline: "Corporate network across 5 cities with OSPF, services and 4G",
        role: "Network design",
        summary: "Corporate network for KUNTUR Logística across five cities, simulated in Cisco Packet Tracer 9.0.1 and configured through the Cisco IOS command line. It started as a linear topology and then moved to a ring, at the professor's request.",
        highlights: [
          "OSPF across the five sites, with static route redistribution.",
          "Independent servers in each city, with a corporate website and email service (SMTP and POP3).",
          "Wireless network with access points and 4G cell towers with their own Central Office and subnet in every city, plus IoT surveillance cameras.",
          "In the final version, static IP and gateway on every device (DHCP was used at the start)."
        ],
        architecture: [
          "Topology: first linear, each city linked to the nearest one to fit the budget; then a ring.",
          "Serial WAN links between the routers of the five cities, for example R-MOCOA, R-CALI and R-ARMENIA.",
          "Addressing: class B for the LANs and class A for the WAN.",
          "Protocols: OSPF, DHCP, DNS, HTTP, SMTP and POP3."
        ]
      }
    },
    projectMetrics: {
      tests: "tests",
      ciWinUbuntu: "Windows + Ubuntu",
      linesOfCode: "lines of code",
      microservices: "microservices",
      orderedMessages: "messages in order with a replica down",
      screens: "screens",
      csharpScripts: "C# scripts",
      upgrades: "upgrades",
      tutorials: "tutorials",
      sites: "sites",
      routing: "routing",
      ringTopology: "Ring topology"
    },
    experience: {
      title: 'Experience',
      timelineTitle: 'Journey',
      stackTitle: 'Technology stack',
      stackIntro: 'Strong command of modern technologies for building complete and scalable web applications.',
      groupFrontend: 'Frontend',
      groupBackendData: 'Backend and data',
      groupTools: 'Tools',
      timeline1Title: 'Software Engineering',
      timeline1Org: 'University',
      timeline1Period: '2022 - Present',
      timeline1Description: 'Academic training in software development, algorithms, data structures, and systems architecture.',
      timeline2Title: 'Frontend Developer',
      timeline2Org: 'Academic project',
      timeline2Period: '2024',
      timeline2Description: 'Developed modern user interfaces with React and Tailwind CSS for university projects.',
      timeline3Title: 'Full Stack Developer',
      timeline3Org: 'Freelance',
      timeline3Period: '2023 - 2024',
      timeline3Description: 'Built complete web applications for local clients, from conception to deployment.',
    },
    testimonials: {
      title: 'Testimonials',
      subtitle: 'What people say after working with me.',
      role1: 'Teammate - University',
      text1:
        'I had the pleasure of working with Sebastian on ONE GAME and other university projects. His ability to solve complex problems, dedication to clean code, and teamwork skills are exceptional. Sebastian consistently brings innovative ideas and gives 100% to every project. He is a talented developer and an excellent teammate.',
      role2: 'Manager - Clinican Veterinary',
      text2:
        'Sebastian managed our database administration and developed our veterinary clinic main website with excellent results. His work on the pet management system for grooming services was outstanding, showing professionalism, responsibility, and strong technical skills. He is a reliable developer committed to excellence.',
      role3: 'Collaborator - University projects',
      text3:
        'Working with Sebastian on university projects has been highly valuable. His professionalism, technical knowledge, and ability to work under pressure stand out. He is always willing to share knowledge and support the team. His methodical approach and attention to detail ensure high-quality results in every project.',
    },
    contact: {
      title: 'Shall we talk?',
      subtitle: 'Write to me and let us talk about your project or your team.',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      copyFailed: 'Could not copy',
      writeEmail: 'Write an email',
      downloadCv: 'Download CV',
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@email.com',
      message: 'Message',
      messagePlaceholder: 'Tell me about your project...',
      send: 'Send message',
      location: 'Location',
      phone: 'Phone',
      country: 'Colombia',
      success: 'Message sent successfully! I will contact you soon.',
    },
    footer: {
      madeWith: 'Made with',
      by: 'by',
      rights: 'All rights reserved',
      downloadCv: 'Download CV',
    },
  },
  pt: {
    nav: {
      menu: 'Menu',
      skills: 'Skills',
      language: 'Idioma',
      theme: 'Tema',
      close: 'Fechar',
      home: 'Inicio',
      about: 'Sobre mim',
      projects: 'Projetos',
      experience: 'Experiencia',
      testimonials: 'Depoimentos',
      contact: 'Contato',
    },
    language: {
      label: 'Idioma',
      es: 'Espanhol',
      en: 'Ingles',
      pt: 'Portugues',
      fr: 'Frances',
    },
    theme: {
      light: 'Claro',
      dark: 'Escuro',
      switchToLight: 'Mudar para modo claro',
      switchToDark: 'Mudar para modo escuro',
    },
    hero: {
      tagline: 'Interfaces cuidadas, código testado e detalhes que se notam.',
      ctaProjects: 'Ver projetos',
      ctaCv: 'Baixar CV',
      scrollHint: 'Role para explorar',
      intro: 'Ola, eu sou',
      role: 'Estudante de Engenharia de Software | Desenvolvedor Full Stack',
      quote: 'Dedicado a dominar o ecossistema digital por meio do aprendizado pratico.',
      projectsCta: 'Ver projetos',
      contactCta: 'Entrar em contato',
    },
    skills: {
      title: 'Skills',
      hint: '(pressione uma tecla)',
      keyboardLabel: "Teclado de skills",
      idle: "Escolha uma tecla para ver onde usei cada tecnologia.",
    },
    /** Frase corta por tecla de `SKILLS` (src/app/data/skills.ts), según el documento fuente de proyectos. */
    skillItems: {
      python: "CLINICAN, app de desktop em Python com PySide6 e 385 testes com pytest.",
      java: "Java 17 nos microsserviços do StreamChat, desenvolvidos em equipe.",
      typescript: "Código tipado no Pulso (Angular), no ONE GAME (Next.js) e neste portfólio.",
      javascript: "O frontend do StreamChat: JavaScript sem framework, conectado por WebSocket.",
      csharp: "CODEX, um jogo 2D de ação em Unity, programado em C# em equipe.",
      unity: "Unity 6 com URP 2D no CODEX: tutorial, inimigos e sistema de melhorias.",
      react: "Este portfólio: React 18 com motion, Vite e Tailwind.",
      nextjs: "ONE GAME: réplica do UNO para 2 a 4 jogadores com bots, em Next.js 15.",
      angular: "No Pulso fiz o check-in diário, o início e o Bienestar U, com seus testes.",
      springboot: "Spring Boot 3 no StreamChat: WebSocket, RabbitMQ, Kafka e JPA.",
      tailwind: "Estilos do ONE GAME e deste portfólio, sobre tokens de design.",
      sqlite: "Banco local do CLINICAN: 12 tabelas com migrações, funciona sem internet.",
      postgresql: "O StreamChat guarda mensagens e estatísticas por grupo no PostgreSQL.",
      rabbitmq: "O StreamChat entrega cada mensagem pelo RabbitMQ; se o Kafka cair, o chat continua.",
      docker: "Todo o StreamChat sobe com um único Docker Compose.",
      kafka: "O StreamChat audita mensagens e processa eventos de digitação com Kafka.",
      aws: "StreamChat implantado na AWS EC2, com Ubuntu, firewall e SSH só com chave.",
      cisco: "KUNTUR: rede de 5 sedes com OSPF, configurada em Cisco IOS (Packet Tracer).",
    },
    sections: {
      aboutTitle: 'Sobre',
      aboutAccent: 'mim',
      projectsTitle: 'Meus',
      projectsAccent: 'Projetos',
      projectsSubtitle: 'Uma selecao de projetos que mostram minhas habilidades em desenvolvimento Full Stack',
      experienceTitle: 'Experiencia &',
      experienceAccent: 'Tecnologias',
      testimonialsTitle: 'Depoimentos &',
      testimonialsAccent: 'Recomendacoes',
      testimonialsSubtitle: 'O que dizem as pessoas que trabalharam comigo',
      contactTitle: 'Contate',
      contactAccent: 'me',
      contactSubtitle: 'Voce tem um projeto em mente? Vamos conversar sobre como posso ajudar',
    },
    about: {
      title: 'Sobre mim',
      body: 'Estudo Engenharia de Software e desenvolvo aplicações web de ponta a ponta. Me importo com código limpo, testes e trabalho em equipe. Busco uma equipe onde continuar aprendendo e contribuir.',
      stats: {
        projects: 'Projetos',
        tests: 'Testes no CLINICAN',
        skills: 'Skills',
      },
      card1Title: 'Colaboracao eficaz',
      card1Text:
        'Orientado para colaboracao eficaz e fortalecimento da dinamica de equipe, com foco em comunicacao clara e trabalho conjunto para atingir objetivos comuns.',
      card2Title: 'Crescimento profissional',
      card2Text:
        'Motivado para integrar equipes de desenvolvimento, aplicar meus conhecimentos e crescer profissionalmente em ambientes desafiadores que impulsionem meu desenvolvimento tecnico e pessoal.',
      card3Title: 'Aprendizado continuo',
      card3Text:
        'Comprometido com aprendizado continuo e excelencia no desenvolvimento de software, mantendo-me atualizado com tecnologias modernas e melhores praticas do setor.',
      summaryTitle: 'Minha abordagem',
      summaryP1:
        'Como estudante de Engenharia de Software e desenvolvedor Full Stack, sou apaixonado por criar solucoes digitais inovadoras que combinem funcionalidade, design e experiencia do usuario.',
      summaryP2:
        'Minha formacao academica, combinada com projetos praticos, permitiu desenvolver habilidades tecnicas solidas em desenvolvimento web moderno, do frontend ao backend, usando tecnologias como React, JavaScript, Python e bancos de dados.',
      summaryP3:
        'Acredito fortemente na importancia de codigo limpo, melhores praticas de desenvolvimento e trabalho em equipe. Meu objetivo e contribuir em projetos relevantes onde eu possa aplicar meus conhecimentos, aprender com profissionais experientes e continuar evoluindo como desenvolvedor.',
      summaryP4:
        'Disciplina, curiosidade tecnica e compromisso com a excelencia sao os pilares que orientam meu desenvolvimento profissional no ecossistema tecnologico.',
    },
    projects: {
      title: 'Projetos',
      subtitle: 'Uma seleção do que já construí.',
      role: 'Papel',
      stack: 'Stack',
      repo: 'Código',
      demo: 'Demo',
      noLinks: 'Sem links públicos',
      viewDetail: 'Ver detalhes',
      highlights: 'Destaques',
      architecture: 'Arquitetura',
      close: 'Fechar',
      oneGameDescription:
        'Uma replica completa e fiel do classico jogo de cartas UNO, desenvolvida com Next.js 15, TypeScript e Tailwind CSS. Inclui suporte para 2-4 jogadores (com IA para bots), todas as cartas especiais (+2, +4, Pular, Inverter e Coringa), animacoes 3D suaves e um design visual marcante com efeito glassmorphism e fundo galactico.',
      featured: 'Destaque',
      typeLabel: 'Projeto Full Stack',
      viewCode: 'Ver codigo',
      viewDemo: 'Ver demo',
      aiTag: 'IA',
    },
    projectItems: {
      clinican: {
        tagline: "Agenda de desktop sem internet para um pet shop de cães real, com lembretes por WhatsApp",
        role: "Autor único",
        summary: "Programa de desktop para Windows 11 que gerencia a agenda do banho e tosa de cães do CLINICAN, Unidade Médica Veterinária, sem precisar de internet. É o meu projeto integrador de Arquitetura de Software.",
        highlights: [
          "Vagas por faixa de horário (2 de máquina, 1 grande, 1 tesoura e 1 complicado) contadas na mesma transação que cria o atendimento: duas pessoas não conseguem pegar a última ao mesmo tempo.",
          "Lembretes por WhatsApp 24 horas e 1 hora antes do atendimento; se um envio falha, é repetido após 1, 5 e 15 minutos.",
          "Cada escrita fica registrada em auditoria, com backup diário e ao fechar (os últimos 30 são guardados).",
          "385 testes com pytest (regra de camadas, concorrência, desempenho sobre cinco anos de dados e funcionamento sem rede) e integração contínua no Windows e no Ubuntu."
        ],
        architecture: [
          "dominio/: regras puras (agenda, vagas, estados, sinais, preços, telefones), sem banco de dados nem rede.",
          "datos/: conexão com o SQLite, migrações e repositórios; é o único lugar com SQL.",
          "servicios/: casos de uso como agenda, clientes, fichas, caixa de saída de lembretes, backups e auditoria.",
          "adaptadores/: canais de notificação (arquivo, console, WhatsApp) e importação de Excel.",
          "interfaz/: apresentadores em Python que chamam os serviços e passam os dados ao QML, que apenas desenha.",
          "Um teste automático verifica que o SQL só fica em datos/ e a rede só em adaptadores/."
        ]
      },
      streamchat: {
        tagline: "Chat em grupo em tempo real com \"está digitando…\" sobre microsserviços",
        role: "Desenvolvimento em equipe",
        summary: "Chat em grupo em tempo real com indicador de \"está digitando…\", construído como 7 microsserviços Java que se comunicam por RabbitMQ e Apache Kafka. Tudo sobe com Docker Compose e foi implantado na AWS.",
        highlights: [
          "O aviso de digitação some cerca de 4 segundos depois de parar de digitar; em um teste, 527 eventos de digitação geraram apenas 44 transições graças ao debounce.",
          "Se uma réplica do chat_api cai, o Nginx tenta na outra: no teste, 100 de 100 mensagens chegaram em ordem.",
          "Se o Kafka cai, a mensagem espera na fila do RabbitMQ e chega quando ele volta.",
          "531 testes unitários em cerca de 7.000 linhas de Java."
        ],
        architecture: [
          "7 serviços: chat_api, chat_backend, audit_bridge, analytics_service, typing_api, typing_processor e status_backend.",
          "A mensagem e a digitação compartilham apenas o navegador e o Nginx, que também faz o papel de gateway.",
          "A auditoria sai do mesmo RabbitMQ que entrega a mensagem; por isso, se o Kafka cai, o chat continua funcionando.",
          "typing_processor usa State, Strategy com Factory e Observer; os serviços seguem portas e adaptadores.",
          "Docker Compose com 16 contêineres; implantação em AWS EC2 t3.large com Ubuntu 24.04."
        ]
      },
      pulso: {
        tagline: "App web de bem-estar estudantil: check-in diário, estatísticas e respiração guiada",
        role: "Check-in diário, início e Bienestar U, com seus testes",
        summary: "App web de bem-estar estudantil feito em Angular 21, em equipe de três. Permite registrar um check-in diário, ver histórico e estatísticas, programar lembretes, fazer exercícios de respiração e encontrar os serviços do Bienestar U.",
        highlights: [
          "Check-in diário em 6 etapas: humor, sono, água, exercício, estresse e resumo.",
          "Tela inicial com progresso do dia, contador de água, sequência e alerta empático após 3 dias com humor \"Muito mal\".",
          "Bienestar U: serviços da universidade com filtro por categoria e botão de contato.",
          "39 arquivos de teste e cerca de 270 testes com Vitest, incluindo 4 de integração."
        ],
        architecture: [
          "Código separado em pages/ (22 telas), domain/ (componentes reutilizáveis por tema), models/ (interfaces e funções compartilhadas, como o cálculo da sequência) e guards/.",
          "Estado com Signals e formulários reativos; os componentes se comunicam com @Input e @Output.",
          "Dois guards no Angular Router: 18 rotas exigem sessão e 4 só abrem sem sessão.",
          "Dados em JSON no localStorage, com um bloco por conta; não há servidor."
        ]
      },
      "one-game": {
        tagline: "Réplica do clássico jogo de cartas UNO para 2-4 jogadores, com bots",
        role: "Projeto Full Stack",
        summary: "Uma réplica completa e fiel do clássico jogo de cartas UNO, desenvolvida com Next.js 15, TypeScript e Tailwind CSS. Inclui suporte para 2-4 jogadores (com IA para bots), todas as cartas especiais (+2, +4, Pular, Inverter e Coringa), animações 3D suaves e um design visual marcante com efeito glassmorphism e fundo galáctico.",
        highlights: [
          "Suporte para 2-4 jogadores, com IA para os bots.",
          "Todas as cartas especiais: +2, +4, Pular, Inverter e Coringa.",
          "Animações 3D suaves e design com efeito glassmorphism e fundo galáctico."
        ],
        architecture: []
      },
      codex: {
        tagline: "Videogame 2D de ação: um antivírus humanoide percorre o ciberespaço",
        role: "Equipe de 3",
        summary: "Videogame 2D de ação, aventura e tiro feito em Unity 6, em equipe de três. O protagonista é CÓDIGO-7, um antivírus humanoide que percorre um ciberespaço, guiado por LUMA, contra o antagonista ERASER-Ω.",
        highlights: [
          "Movimento com correr, pular, agachar e dash com breve invencibilidade; teclado e gamepad.",
          "Quatro tipos de inimigos: estático, de patrulha, que atira projéteis e corpo a corpo.",
          "5 melhorias de até 5 níveis, compradas com os dados coletados.",
          "8 cenas de tutorial e a Fase 1 (Disco Rígido), com até 5 slots de save."
        ],
        architecture: [
          "Cerca de 5.600 linhas de C# em 54 scripts, organizados em Player, Enemies, Upgrades, UI, Systems, Tutorial e Interactables.",
          "Singletons persistentes entre cenas (TutorialManager e DataManager) e eventos do Unity para avisar quando um dado é coletado.",
          "Melhorias como ScriptableObjects, um por melhoria; PlayerPrefs para os slots de save, a moeda e os níveis de melhoria.",
          "Input System com ações criadas por código; gráficos com Universal Render Pipeline 2D."
        ]
      },
      kuntur: {
        tagline: "Rede corporativa de 5 cidades com OSPF, serviços e 4G",
        role: "Projeto da rede",
        summary: "Rede corporativa da KUNTUR Logística para cinco cidades, simulada no Cisco Packet Tracer 9.0.1 e configurada com Cisco IOS pela linha de comando. Começou linear e depois passou à topologia em anel, a pedido do professor.",
        highlights: [
          "OSPF entre as cinco sedes, com redistribuição de rotas estáticas.",
          "Servidores independentes por cidade, com site corporativo e serviço de e-mail (SMTP e POP3).",
          "Rede sem fio com pontos de acesso e torres celulares 4G com seu Central Office e sub-rede própria em cada cidade, além de câmeras de vigilância IoT.",
          "Na versão final, IP e gateway estáticos em todos os dispositivos (no início usava-se DHCP)."
        ],
        architecture: [
          "Topologia: primeiro linear, cada cidade ligada à mais próxima por orçamento; depois em anel.",
          "Enlaces WAN seriais entre os roteadores das cinco cidades, por exemplo R-MOCOA, R-CALI e R-ARMENIA.",
          "Endereçamento: LAN de classe B e WAN de classe A.",
          "Protocolos: OSPF, DHCP, DNS, HTTP, SMTP e POP3."
        ]
      }
    },
    projectMetrics: {
      tests: "testes",
      ciWinUbuntu: "Windows + Ubuntu",
      linesOfCode: "linhas de código",
      microservices: "microsserviços",
      orderedMessages: "mensagens em ordem com uma réplica fora do ar",
      screens: "telas",
      csharpScripts: "scripts C#",
      upgrades: "melhorias",
      tutorials: "tutoriais",
      sites: "sedes",
      routing: "roteamento",
      ringTopology: "Topologia em anel"
    },
    experience: {
      title: 'Experiência',
      timelineTitle: 'Trajetoria',
      stackTitle: 'Stack tecnologico',
      stackIntro: 'Dominio de tecnologias modernas para desenvolver aplicacoes web completas e escalaveis.',
      groupFrontend: 'Frontend',
      groupBackendData: 'Backend e dados',
      groupTools: 'Ferramentas',
      timeline1Title: 'Engenharia de Software',
      timeline1Org: 'Universidade',
      timeline1Period: '2022 - Presente',
      timeline1Description: 'Formação acadêmica em desenvolvimento de software, algoritmos, estruturas de dados e arquitetura de sistemas.',
      timeline2Title: 'Desenvolvedor Frontend',
      timeline2Org: 'Projeto acadêmico',
      timeline2Period: '2024',
      timeline2Description: 'Desenvolvimento de interfaces modernas usando React e Tailwind CSS para projetos universitários.',
      timeline3Title: 'Desenvolvedor Full Stack',
      timeline3Org: 'Freelance',
      timeline3Period: '2023 - 2024',
      timeline3Description: 'Desenvolvimento de aplicações web completas para clientes locais, da concepção ao deploy.',
    },
    testimonials: {
      title: 'Depoimentos',
      subtitle: 'O que dizem as pessoas que trabalharam comigo.',
      role1: 'Colega de equipe - Universidade',
      text1:
        'Tive o prazer de trabalhar com Sebastian no desenvolvimento do ONE GAME e em outros projetos universitários. Sua habilidade para resolver problemas complexos, dedicação a código limpo e capacidade de trabalho em equipe são excepcionais. Sebastian sempre traz ideias inovadoras e se compromete 100% com cada projeto. É um desenvolvedor talentoso e um excelente colega.',
      role2: 'Gestora - Veterinária Clinican',
      text2:
        'Sebastian cuidou de forma exemplar da administração do nosso banco de dados e do desenvolvimento do site principal da nossa clínica veterinária. Seu trabalho no sistema de gestão de pets para o serviço de banho e tosa foi impecável, demonstrando profissionalismo, responsabilidade e grande capacidade técnica. É um desenvolvedor confiável e comprometido com a excelência.',
      role3: 'Colaborador - Projetos universitários',
      text3:
        'Colaborar com Sebastian em diversos projetos universitários foi uma experiência muito valiosa. Seu profissionalismo, conhecimento técnico e habilidade para trabalhar sob pressão se destacam. Ele está sempre disposto a compartilhar conhecimento e apoiar a equipe. Sua abordagem metódica e atenção aos detalhes garantem resultados de alta qualidade em cada projeto.',
    },
    contact: {
      title: 'Vamos conversar?',
      subtitle: 'Escreva-me e conversamos sobre seu projeto ou sua equipe.',
      copyEmail: 'Copiar email',
      copied: 'Copiado!',
      copyFailed: 'Não foi possível copiar',
      writeEmail: 'Escrever email',
      downloadCv: 'Baixar CV',
      name: 'Nome',
      namePlaceholder: 'Seu nome',
      email: 'Email',
      emailPlaceholder: 'voce@email.com',
      message: 'Mensagem',
      messagePlaceholder: 'Conte-me sobre seu projeto...',
      send: 'Enviar mensagem',
      location: 'Localizacao',
      phone: 'Telefone',
      country: 'Colombia',
      success: 'Mensagem enviada com sucesso! Entrarei em contato em breve.',
    },
    footer: {
      madeWith: 'Feito com',
      by: 'por',
      rights: 'Todos os direitos reservados',
      downloadCv: 'Baixar CV',
    },
  },
  fr: {
    nav: {
      menu: 'Menu',
      skills: 'Compétences',
      language: 'Langue',
      theme: 'Thème',
      close: 'Fermer',
      home: 'Accueil',
      about: 'A propos',
      projects: 'Projets',
      experience: 'Experience',
      testimonials: 'Temoignages',
      contact: 'Contact',
    },
    language: {
      label: 'Langue',
      es: 'Espagnol',
      en: 'Anglais',
      pt: 'Portugais',
      fr: 'Francais',
    },
    theme: {
      light: 'Clair',
      dark: 'Sombre',
      switchToLight: 'Passer au mode clair',
      switchToDark: 'Passer au mode sombre',
    },
    hero: {
      tagline: 'Des interfaces soignées, du code testé et des détails qui se remarquent.',
      ctaProjects: 'Voir les projets',
      ctaCv: 'Télécharger le CV',
      scrollHint: 'Faites défiler pour explorer',
      intro: 'Bonjour, je suis',
      role: 'Etudiant en ingenierie logicielle | Developpeur Full Stack',
      quote: 'Dedie a maitriser l ecosysteme numerique grace a l apprentissage pratique.',
      projectsCta: 'Voir les projets',
      contactCta: 'Contacter',
    },
    skills: {
      title: 'Compétences',
      hint: '(appuyez sur une touche)',
      keyboardLabel: "Clavier de compétences",
      idle: "Choisissez une touche pour voir où j'ai utilisé chaque technologie.",
    },
    /** Frase corta por tecla de `SKILLS` (src/app/data/skills.ts), según el documento fuente de proyectos. */
    skillItems: {
      python: "CLINICAN, application de bureau en Python avec PySide6 et 385 tests pytest.",
      java: "Java 17 dans les microservices de StreamChat, développés en équipe.",
      typescript: "Code typé dans Pulso (Angular), ONE GAME (Next.js) et ce portfolio.",
      javascript: "Le frontend de StreamChat : JavaScript sans framework, connecté par WebSocket.",
      csharp: "CODEX, un jeu d'action 2D sous Unity, programmé en C# en équipe.",
      unity: "Unity 6 avec URP 2D dans CODEX : tutoriel, ennemis et système d'améliorations.",
      react: "Ce portfolio : React 18 avec motion, Vite et Tailwind.",
      nextjs: "ONE GAME : réplique du UNO pour 2 à 4 joueurs avec bots, en Next.js 15.",
      angular: "Dans Pulso, j'ai réalisé le check-in quotidien, l'accueil et Bienestar U, avec leurs tests.",
      springboot: "Spring Boot 3 dans StreamChat : WebSocket, RabbitMQ, Kafka et JPA.",
      tailwind: "Styles de ONE GAME et de ce portfolio, sur des tokens de design.",
      sqlite: "Base locale de CLINICAN : 12 tables avec migrations, fonctionne hors ligne.",
      postgresql: "StreamChat stocke les messages et les statistiques par groupe dans PostgreSQL.",
      rabbitmq: "StreamChat livre chaque message via RabbitMQ ; si Kafka tombe, le chat continue.",
      docker: "Tout StreamChat démarre avec un seul Docker Compose.",
      kafka: "StreamChat audite les messages et traite les événements de saisie avec Kafka.",
      aws: "StreamChat déployé sur AWS EC2, avec Ubuntu, pare-feu et SSH par clé uniquement.",
      cisco: "KUNTUR : réseau de 5 sites avec OSPF, configuré en Cisco IOS (Packet Tracer).",
    },
    sections: {
      aboutTitle: 'A propos de',
      aboutAccent: 'moi',
      projectsTitle: 'Mes',
      projectsAccent: 'Projets',
      projectsSubtitle: 'Une selection de projets qui demontre mes competences en developpement Full Stack',
      experienceTitle: 'Experience &',
      experienceAccent: 'Technologies',
      testimonialsTitle: 'Temoignages &',
      testimonialsAccent: 'Recommandations',
      testimonialsSubtitle: 'Ce que disent les personnes qui ont travaille avec moi',
      contactTitle: 'Contacte',
      contactAccent: 'moi',
      contactSubtitle: 'Vous avez un projet en tete? Parlons de la facon dont je peux vous aider',
    },
    about: {
      title: 'À propos',
      body: 'J\'étudie le génie logiciel et je développe des applications web de bout en bout. Le code propre, les tests et le travail d\'équipe comptent pour moi. Je cherche une équipe où continuer à apprendre et contribuer.',
      stats: {
        projects: 'Projets',
        tests: 'Tests dans CLINICAN',
        skills: 'Compétences',
      },
      card1Title: 'Collaboration efficace',
      card1Text:
        'Oriente vers une collaboration efficace et le renforcement de la dynamique d equipe, avec une communication claire et un travail collectif pour atteindre des objectifs communs.',
      card2Title: 'Croissance professionnelle',
      card2Text:
        'Motive pour integrer des equipes de developpement, appliquer mes connaissances et progresser professionnellement dans des environnements exigeants qui renforcent mon evolution technique et personnelle.',
      card3Title: 'Apprentissage continu',
      card3Text:
        'Engage dans l apprentissage continu et l excellence en developpement logiciel, en restant a jour avec les technologies modernes et les meilleures pratiques du secteur.',
      summaryTitle: 'Mon approche',
      summaryP1:
        'En tant qu etudiant en ingenierie logicielle et developpeur Full Stack, je suis passionne par la creation de solutions numeriques innovantes qui combinent fonctionnalite, design et experience utilisateur.',
      summaryP2:
        'Ma formation academique, combinee a des projets pratiques, m a permis de developper de solides competences techniques en developpement web moderne, du frontend au backend, avec des technologies comme React, JavaScript, Python et les bases de donnees.',
      summaryP3:
        'Je crois fermement a l importance du code propre, des bonnes pratiques de developpement et du travail en equipe. Mon objectif est de contribuer a des projets significatifs ou je peux appliquer mes connaissances, apprendre de professionnels experimentes et continuer a evoluer comme developpeur.',
      summaryP4:
        'La discipline, la curiosite technique et l engagement vers l excellence sont les piliers qui guident mon developpement professionnel dans l ecosysteme technologique.',
    },
    projects: {
      title: 'Projets',
      subtitle: 'Une sélection de ce que j\'ai construit.',
      role: 'Rôle',
      stack: 'Stack',
      repo: 'Code',
      demo: 'Demo',
      noLinks: 'Aucun lien public',
      viewDetail: 'Voir le détail',
      highlights: 'Points forts',
      architecture: 'Architecture',
      close: 'Fermer',
      oneGameDescription:
        'Une recreation complete et fidele du jeu de cartes UNO classique, developpee avec Next.js 15, TypeScript et Tailwind CSS. Elle inclut un support pour 2-4 joueurs (avec IA pour les bots), toutes les cartes speciales (+2, +4, Passer, Inverser et Joker), des animations 3D fluides et un design visuel marquant avec effet glassmorphism et fond galactique.',
      featured: 'En vedette',
      typeLabel: 'Projet Full Stack',
      viewCode: 'Voir le code',
      viewDemo: 'Voir la demo',
      aiTag: 'IA',
    },
    projectItems: {
      clinican: {
        tagline: "Agenda de bureau hors ligne pour un salon de toilettage canin réel, avec rappels WhatsApp",
        role: "Auteur unique",
        summary: "Programme de bureau pour Windows 11 qui gère l'agenda du salon de toilettage canin de CLINICAN, Unité Médicale Vétérinaire, sans avoir besoin d'internet. C'est mon projet intégrateur d'Architecture logicielle.",
        highlights: [
          "Les places par créneau (2 machine, 1 grand, 1 ciseaux et 1 compliqué) sont comptées dans la même transaction que celle qui crée le rendez-vous : deux personnes ne peuvent pas prendre la dernière en même temps.",
          "Rappels WhatsApp 24 heures et 1 heure avant le rendez-vous ; si un envoi échoue, il est retenté après 1, 5 et 15 minutes.",
          "Chaque écriture est consignée dans un audit, avec une sauvegarde quotidienne et une à la fermeture (les 30 dernières sont conservées).",
          "385 tests avec pytest (règle des couches, concurrence, performance sur cinq ans de données et fonctionnement hors réseau) et intégration continue sous Windows et Ubuntu."
        ],
        architecture: [
          "dominio/ : règles pures (agenda, places, états, acomptes, prix, téléphones), sans base de données ni réseau.",
          "datos/ : connexion à SQLite, migrations et dépôts ; c'est le seul endroit où il y a du SQL.",
          "servicios/ : cas d'usage comme l'agenda, les clients, les fiches, la boîte d'envoi des rappels, les sauvegardes et l'audit.",
          "adaptadores/ : canaux de notification (fichier, console, WhatsApp) et import Excel.",
          "interfaz/ : présentateurs en Python qui appellent les services et transmettent les données à QML, qui ne fait que dessiner.",
          "Un test automatique vérifie que le SQL n'existe que dans datos/ et le réseau que dans adaptadores/."
        ]
      },
      streamchat: {
        tagline: "Chat de groupe en temps réel avec « est en train d'écrire… », sur des microservices",
        role: "Développement en équipe",
        summary: "Chat de groupe en temps réel avec indicateur « est en train d'écrire… », construit sous forme de 7 microservices Java qui communiquent par RabbitMQ et Apache Kafka. Tout démarre avec Docker Compose et a été déployé sur AWS.",
        highlights: [
          "L'indicateur de saisie disparaît environ 4 secondes après l'arrêt de la frappe ; lors d'un test, 527 événements de frappe n'ont produit que 44 transitions grâce au debounce.",
          "Si une réplique de chat_api tombe, Nginx réessaie sur l'autre : lors du test, 100 messages sur 100 sont arrivés dans l'ordre.",
          "Si Kafka tombe, le message attend dans la file RabbitMQ et arrive au retour.",
          "531 tests unitaires pour environ 7 000 lignes de Java."
        ],
        architecture: [
          "7 services : chat_api, chat_backend, audit_bridge, analytics_service, typing_api, typing_processor et status_backend.",
          "Le message et la frappe ne partagent que le navigateur et Nginx, qui fait aussi office de passerelle.",
          "L'audit part du même RabbitMQ qui livre le message ; si Kafka tombe, le chat continue donc de fonctionner.",
          "typing_processor utilise State, Strategy avec Factory et Observer ; les services suivent le modèle ports et adaptateurs.",
          "Docker Compose avec 16 conteneurs ; déploiement sur AWS EC2 t3.large avec Ubuntu 24.04."
        ]
      },
      pulso: {
        tagline: "Application web de bien-être étudiant : bilan quotidien, statistiques et respiration guidée",
        role: "Bilan quotidien, accueil et Bienestar U, avec leurs tests",
        summary: "Application web de bien-être étudiant réalisée avec Angular 21, en équipe de trois. Elle permet d'enregistrer un bilan quotidien, de consulter l'historique et les statistiques, de programmer des rappels, de faire des exercices de respiration et de trouver les services de Bienestar U.",
        highlights: [
          "Bilan quotidien en 6 étapes : humeur, sommeil, eau, exercice, stress et résumé.",
          "Accueil avec progression du jour, compteur d'eau, série et alerte empathique après 3 jours d'humeur « Très mal ».",
          "Bienestar U : services de l'université avec filtre par catégorie et bouton de contact.",
          "39 fichiers de test et environ 270 tests avec Vitest, dont 4 d'intégration."
        ],
        architecture: [
          "Code séparé en pages/ (22 écrans), domain/ (composants réutilisables par thème), models/ (interfaces et fonctions partagées, comme le calcul de la série) et guards/.",
          "État avec Signals et formulaires réactifs ; les composants communiquent via @Input et @Output.",
          "Deux guards dans Angular Router : 18 routes exigent une session et 4 ne s'ouvrent que sans session.",
          "Données en JSON dans localStorage, un bloc par compte ; il n'y a pas de serveur."
        ]
      },
      "one-game": {
        tagline: "Réplique du jeu de cartes UNO classique pour 2 à 4 joueurs, avec des bots",
        role: "Projet Full Stack",
        summary: "Une réplique complète et fidèle du jeu de cartes UNO classique, développée avec Next.js 15, TypeScript et Tailwind CSS. Elle inclut un support pour 2-4 joueurs (avec IA pour les bots), toutes les cartes spéciales (+2, +4, Passer, Inverser et Joker), des animations 3D fluides et un design visuel marquant avec effet glassmorphism et fond galactique.",
        highlights: [
          "Support pour 2 à 4 joueurs, avec IA pour les bots.",
          "Toutes les cartes spéciales : +2, +4, Passer, Inverser et Joker.",
          "Animations 3D fluides et design avec effet glassmorphism et fond galactique."
        ],
        architecture: []
      },
      codex: {
        tagline: "Jeu vidéo 2D d'action : un antivirus humanoïde parcourt le cyberespace",
        role: "Équipe de 3",
        summary: "Jeu vidéo 2D d'action, d'aventure et de tir réalisé avec Unity 6, en équipe de trois. Le protagoniste est CÓDIGO-7, un antivirus humanoïde qui parcourt un cyberespace, guidé par LUMA, face à l'antagoniste ERASER-Ω.",
        highlights: [
          "Déplacements : courir, sauter, s'accroupir et dash avec brève invincibilité ; clavier et manette.",
          "Quatre types d'ennemis : statique, de patrouille, tireur de projectiles et au corps à corps.",
          "5 améliorations jusqu'au niveau 5, achetées avec les données collectées.",
          "8 scènes de tutoriel et le Niveau 1 (Disque dur), avec jusqu'à 5 emplacements de sauvegarde."
        ],
        architecture: [
          "Environ 5 600 lignes de C# dans 54 scripts, organisés en Player, Enemies, Upgrades, UI, Systems, Tutorial et Interactables.",
          "Singletons persistants entre les scènes (TutorialManager et DataManager) et événements Unity pour signaler la collecte d'une donnée.",
          "Améliorations sous forme de ScriptableObjects, un par amélioration ; PlayerPrefs pour les emplacements de sauvegarde, la monnaie et les niveaux d'amélioration.",
          "Input System avec des actions créées par code ; graphismes avec Universal Render Pipeline 2D."
        ]
      },
      kuntur: {
        tagline: "Réseau d'entreprise de 5 villes avec OSPF, services et 4G",
        role: "Conception du réseau",
        summary: "Réseau d'entreprise de KUNTUR Logística pour cinq villes, simulé dans Cisco Packet Tracer 9.0.1 et configuré avec Cisco IOS en ligne de commande. Il était d'abord linéaire, puis est passé à une topologie en anneau, à la demande du professeur.",
        highlights: [
          "OSPF entre les cinq sites, avec redistribution de routes statiques.",
          "Serveurs indépendants par ville, avec site web d'entreprise et service de messagerie (SMTP et POP3).",
          "Réseau sans fil avec points d'accès et antennes 4G avec leur Central Office et leur sous-réseau propre dans chaque ville, plus des caméras de surveillance IoT.",
          "Dans la version finale, IP et passerelle statiques sur tous les appareils (DHCP au départ)."
        ],
        architecture: [
          "Topologie : d'abord linéaire, chaque ville reliée à la plus proche pour des raisons de budget ; puis en anneau.",
          "Liaisons WAN séries entre les routeurs des cinq villes, par exemple R-MOCOA, R-CALI et R-ARMENIA.",
          "Adressage : LAN de classe B et WAN de classe A.",
          "Protocoles : OSPF, DHCP, DNS, HTTP, SMTP et POP3."
        ]
      }
    },
    projectMetrics: {
      tests: "tests",
      ciWinUbuntu: "Windows + Ubuntu",
      linesOfCode: "lignes de code",
      microservices: "microservices",
      orderedMessages: "messages dans l'ordre avec une réplique en panne",
      screens: "écrans",
      csharpScripts: "scripts C#",
      upgrades: "améliorations",
      tutorials: "tutoriels",
      sites: "sites",
      routing: "routage",
      ringTopology: "Topologie en anneau"
    },
    experience: {
      title: 'Expérience',
      timelineTitle: 'Parcours',
      stackTitle: 'Stack technologique',
      stackIntro: 'Maitrise des technologies modernes pour developper des applications web completes et evolutives.',
      groupFrontend: 'Frontend',
      groupBackendData: 'Backend et donnees',
      groupTools: 'Outils',
      timeline1Title: 'Ingénierie logicielle',
      timeline1Org: 'Université',
      timeline1Period: '2022 - Présent',
      timeline1Description: 'Formation académique en développement logiciel, algorithmes, structures de données et architecture des systèmes.',
      timeline2Title: 'Développeur Frontend',
      timeline2Org: 'Projet académique',
      timeline2Period: '2024',
      timeline2Description: 'Développement d\'interfaces modernes avec React et Tailwind CSS pour des projets universitaires.',
      timeline3Title: 'Développeur Full Stack',
      timeline3Org: 'Freelance',
      timeline3Period: '2023 - 2024',
      timeline3Description: 'Développement d\'applications web complètes pour des clients locaux, de la conception au déploiement.',
    },
    testimonials: {
      title: 'Témoignages',
      subtitle: 'Ce que disent les personnes qui ont travaillé avec moi.',
      role1: 'Coéquipier - Université',
      text1:
        'J\'ai eu le plaisir de travailler avec Sebastian sur ONE GAME et d\'autres projets universitaires. Sa capacité à résoudre des problèmes complexes, son engagement envers un code propre et son esprit d\'équipe sont exceptionnels. Sebastian apporte toujours des idées innovantes et s\'investit à 100 % dans chaque projet. C\'est un développeur talentueux et un excellent coéquipier.',
      role2: 'Responsable - Clinique vétérinaire Clinican',
      text2:
        'Sebastian a géré de façon exemplaire l\'administration de notre base de données ainsi que le développement du site principal de notre clinique vétérinaire. Son travail sur le système de gestion des animaux pour le service de toilettage a été impeccable, montrant professionnalisme, responsabilité et forte compétence technique. C\'est un développeur fiable et engagé envers l\'excellence.',
      role3: 'Collaborateur - Projets universitaires',
      text3:
        'Collaborer avec Sebastian sur différents projets universitaires a été très enrichissant. Son professionnalisme, ses connaissances techniques et sa capacité à travailler sous pression se distinguent. Il est toujours prêt à partager ses connaissances et à soutenir l\'équipe. Son approche méthodique et son attention au détail garantissent des résultats de haute qualité dans chaque projet.',
    },
    contact: {
      title: 'On en parle ?',
      subtitle: 'Écrivez-moi et parlons de votre projet ou de votre équipe.',
      copyEmail: 'Copier l\'email',
      copied: 'Copié !',
      copyFailed: 'Copie impossible',
      writeEmail: 'Écrire un email',
      downloadCv: 'Télécharger le CV',
      name: 'Nom',
      namePlaceholder: 'Votre nom',
      email: 'Email',
      emailPlaceholder: 'vous@email.com',
      message: 'Message',
      messagePlaceholder: 'Parlez-moi de votre projet...',
      send: 'Envoyer le message',
      location: 'Localisation',
      phone: 'Telephone',
      country: 'Colombie',
      success: 'Message envoye avec succes! Je vous contacterai bientot.',
    },
    footer: {
      madeWith: 'Fait avec',
      by: 'par',
      rights: 'Tous droits reserves',
      downloadCv: 'Telecharger CV',
    },
  },
};

export function useTranslations() {
  const { language } = useLanguage();
  return translations[language];
}
