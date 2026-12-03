# Proyectos finales del semestre

Dec 3, 2026 · @Sebastian Lopez Benavides

Este documento reúne seis proyectos: los cuatro que nombraste (CLINICAN, Pulso, StreamChat y KUNTUR) y los dos repositorios que compartiste aparte (CODEX y Consumo de Energía). Todo sale del código y los README de cada repositorio, salvo KUNTUR, que no tiene repositorio.

## Resumen

| Proyecto | Qué es | Tecnologías clave | Repositorio |
| --- | --- | --- | --- |
| CLINICAN | Agenda de escritorio para una peluquería canina, sin internet | Python, PySide6/QML, SQLite, WhatsApp API | [seba4s/Clinican](https://github.com/seba4s/Clinican) |
| Pulso | App web de bienestar estudiantil | Angular 21, TypeScript, Vitest | [juangallardo19/Pulso](https://github.com/juangallardo19/Pulso) |
| CODEX | Videojuego 2D de acción y disparos | Unity 6, C#, URP 2D | [seba4s/codex](https://github.com/seba4s/codex) |
| Consumo de Energía | Pipeline de datos y análisis del consumo de un hogar | Scrapy, PySpark, Power BI, SciPy, Angular 22 | [juangallardo19/Consumo\_Energia\_Residencial](https://github.com/juangallardo19/Consumo_Energia_Residencial) |
| KUNTUR Logística | Red corporativa de 5 ciudades | Cisco Packet Tracer, OSPF, Cisco IOS | No tiene |
| StreamChat | Chat grupal en tiempo real con microservicios | Java 17, Spring Boot, RabbitMQ, Kafka, Docker, AWS | [juangallardo19/Stream-Chat](https://github.com/juangallardo19/Stream-Chat) |

## 1. CLINICAN

CLINICAN es un programa de escritorio para Windows 11 que maneja la agenda de la peluquería canina de CLINICAN, Unidad Médica Veterinaria, sin necesidad de internet. Es tu proyecto integrador de Arquitectura de Software. Repositorio: [seba4s/Clinican](https://github.com/seba4s/Clinican).

### Qué hace

| Sección | Funciones |
| --- | --- |
| Agenda | Hoja del día tipo Excel con 16 franjas de 30 min (9:00 a 16:30, lunes a sábado); nuevo turno, mover, abono, inasistencia, ficha de servicio y bloqueo de horas |
| Clientes | Búsqueda por cédula, nombre, celular o mascota; saldo a favor; autorización de datos (Ley 1581 de 2012); historial con fichas; unir duplicados; importar desde Excel |
| Recordatorios | Bandeja de salida: por enviar, enviados, fallidos (reintentar o corregir el celular) y descartados |
| Ajustes | Horario, bloqueos, cupos, abono, precios, razas, canal de recordatorios, respaldos y registro de cambios |

### Reglas de negocio

- **Cupos por franja:** 2 de máquina, 1 grande, 1 tijera y 1 complicado. El cupo se cuenta en la misma transacción que crea el turno, así que dos personas no pueden tomar el último a la vez.
- **Estados del turno:** pendiente de abono → confirmado → en atención → atendido → entregado. Un turno también puede liberarse, cancelarse o quedar como inasistencia.
- **Abono:** $20.000, que vence a los 30 minutos. Acepta pagos parciales, y lo que sobra queda como saldo a favor.
- **Inasistencia:** con aviso de 12 horas o más, el abono queda a favor; sin aviso, se pierde.
- **Precios con fecha de vigencia:** máquina $45.000, grande $70.000, tijera $50.000 y complicado $50.000.
- **Recordatorios por WhatsApp:** 24 horas y 1 hora antes del turno. Si un envío falla, se reintenta a los 1, 5 y 15 minutos.
- **Seguridad de los datos:** cada escritura queda en auditoría, y hay respaldo diario y al cerrar, con los últimos 30 guardados.

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Lenguaje | Python 3.11 o superior |
| Interfaz | PySide6 6.12 (Qt) con QML; sigue el modo claro u oscuro de Windows |
| Base de datos | SQLite local con migraciones; 12 tablas, entre ellas propietarios, mascotas, turnos, precios, fichas y notificaciones de salida |
| Mensajería | API de WhatsApp Business de Meta (Graph API v25.0), plantilla `recordatorio_turno` en español de Colombia |
| Importación | openpyxl, con una plantilla de Excel para cargar mascotas |
| Pruebas | pytest, con 385 pruebas: regla de capas, concurrencia, rendimiento sobre cinco años de datos y funcionamiento sin red |
| Integración continua | GitHub Actions, en Windows y Ubuntu, en cada push y pull request |

### Arquitectura

El código está separado en capas, y una prueba automática revisa que el SQL solo esté en `datos/` y la red solo en `adaptadores/`.

| Capa | Contenido |
| --- | --- |
| `dominio/` | Reglas puras: agenda, cupos, estados, abonos, precios, teléfonos. Sin base de datos ni red |
| `datos/` | Conexión a SQLite, migraciones y repositorios. Único lugar con SQL |
| `servicios/` | Casos de uso: agenda, clientes, fichas, bandeja de recordatorios, despachador, respaldos, auditoría |
| `adaptadores/` | Canales de notificación (archivo, consola, WhatsApp) e importación de Excel |
| `interfaz/puentes/` | Presentadores en Python que llaman a los servicios y le pasan datos a QML |
| `interfaz/qml/` | Pantallas y componentes QML, que solo dibujan |

El tamaño aproximado es de 4.900 líneas de Python en el backend, 3.000 en el frontend y 2.300 de QML. La primera versión, hecha con CustomTkinter, queda guardada en la etiqueta git `app-anterior`.

## 2. Pulso

Pulso es una app web de bienestar estudiantil hecha en Angular 21, en equipo de tres: juangallardo19, seba4s (tú) y andresc1108. Permite registrar un check-in diario, ver historial y estadísticas, programar recordatorios, hacer ejercicios de respiración y encontrar los servicios de Bienestar U. Repositorio: [juangallardo19/Pulso](https://github.com/juangallardo19/Pulso).

### Qué hace

| Pantalla | Ruta | Función |
| --- | --- | --- |
| Splash y onboarding | `/`, `/onboarding` | Presentación de la app |
| Login y registro | `/login`, `/registro` | Formularios reactivos con validaciones |
| Metas | `/metas` | Horas de sueño, vasos de agua y minutos de ejercicio |
| Inicio | `/inicio` | Saludo, progreso del día, contador de agua, racha y alerta empática tras 3 días con ánimo «Muy mal» |
| Check-in diario | `/checkin/animo` a `/checkin/listo` | 6 pasos: ánimo, sueño, agua, ejercicio, estrés y resumen |
| Historial | `/historial`, `/historial/dia` | Calendario del mes y detalle del día |
| Estadísticas | `/estadisticas` | Promedios con cambio semana a semana y mes a mes |
| Recordatorios | `/recordatorios` | Crear, activar, desactivar y eliminar; avisan con notificaciones del navegador |
| Respira | `/respira`, `/respira/sesion` | Respiración guiada con reloj segundo a segundo |
| Bienestar U | `/bienestar` | Servicios de la universidad con filtro por categoría y botón de contacto |
| Perfil y privacidad | `/perfil`, `/privacidad` | Datos del usuario, modo oscuro y borrado de datos |

### Tu parte

Hiciste el check-in diario, el inicio y Bienestar U, con sus pruebas: stepper, mood-option, chip-option, service-card, las 7 páginas del check-in, inicio y bienestar.

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Framework | Angular 21 con componentes standalone, TypeScript 5.9 y SCSS |
| Estado | Signals (`signal`, `set`, `update`) |
| Formularios | Formularios reactivos con `FormBuilder` y `Validators` |
| Navegación | Angular Router con dos guards: 18 rutas exigen sesión (`conSesion`) y 4 solo se abren sin sesión (`sinSesion`) |
| Datos | JSON en `localStorage`; cada cuenta guarda su propio bloque de datos |
| APIs del navegador | Notificaciones, `matchMedia` para el modo oscuro del sistema y temporizadores |
| Pruebas | Vitest con jsdom: 39 archivos de prueba y unas 270 pruebas, incluidas 4 de integración |
| Calidad | Prettier y configuración de VS Code |

### Arquitectura

El código separa `pages/` (las 22 pantallas), `domain/` (componentes reutilizables por tema, como check-in, historial y recordatorios), `models/` (interfaces y funciones compartidas, como el cálculo de racha) y `guards/`. Los componentes se comunican con `@Input` y `@Output`.

### Limitaciones conocidas

- No hay servidor: los datos solo existen en ese navegador.
- Las contraseñas se guardan sin cifrar en `localStorage`, por ser una app de clase solo de frontend.
- Los recordatorios solo avisan mientras la app está abierta y con permiso del navegador.

## 3. CODEX

CODEX es un videojuego 2D de acción, aventura y disparos hecho en Unity 6, con Juan Montezuma y Andrés Criollo. El protagonista es CÓDIGO-7, un antivirus humanoide que recorre un ciberespacio, guiado por LUMA, contra el antagonista ERASER-Ω. Repositorio: [seba4s/codex](https://github.com/seba4s/codex).

Pregunta abierta: el último commit del repositorio es del 27 de mayo de 2026, así que este proyecto podría ser del semestre anterior.

### Qué hace

| Parte | Contenido |
| --- | --- |
| Escenas | Menú principal, elegir partida, opciones, mejoras, 8 escenas de tutorial y el Nivel 1 (Disco Duro) |
| Tutorial | 8 bloques en orden: materialización, disparo, recolección de datos, daño y esquive, terminal, plataformas especiales, enemigos combinados y puerto de salida |
| Movimiento | Correr, saltar, agacharse y dash con invencibilidad breve; teclado y gamepad |
| Enemigos | Archivos infectados de 4 tipos: estático, de patrulla, que dispara proyectiles y cuerpo a cuerpo |
| Mejoras | 5 mejoras de hasta 5 niveles, compradas con los datos recolectados: Arma de Purga, Escudo de Integridad, Módulo de Escaneo, Nano Reparación y Protocolo de Velocidad |
| Guardado | Hasta 5 ranuras de partida, cada una con el nivel alcanzado y la fecha |
| Ayudas del mundo | Terminales de reparación, puntos de control, plataformas que caen o colapsan, zonas de muerte y pinchos |
| Guía LUMA | Diálogos con efecto de máquina de escribir y pistas cuando el jugador lleva tiempo sin actuar |

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Motor | Unity 6 (versión 6000.4.4f1) |
| Lenguaje | C#, unas 5.600 líneas en 54 scripts |
| Gráficos | Universal Render Pipeline 2D, Tilemap, Sprite Shape, animación 2D e importadores de Aseprite y PSD |
| Controles | Input System, con acciones creadas por código |
| Texto e interfaz | TextMesh Pro y uGUI |
| Datos de mejoras | ScriptableObjects, uno por mejora |
| Persistencia | PlayerPrefs para ranuras de guardado, moneda y niveles de mejora |

### Arquitectura

Los scripts están organizados por carpetas: `Player`, `Enemies`, `Upgrades`, `UI`, `Systems`, `Tutorial` e `Interactables`. Usa singletons persistentes entre escenas (`TutorialManager`, `DataManager`), eventos de Unity para avisar cuando se recolecta un dato y una transición de escena con efecto de glitch.

## 4. Consumo de Energía Residencial

Es el proyecto final de Ingeniería de Datasets del Grupo 7: Juan Pablo Gallardo, Sebastián López (tú) y Juan Sebastián Castaño. Analiza el consumo eléctrico de una casa en Sceaux, Francia, de diciembre de 2006 a noviembre de 2010, para encontrar oportunidades de ahorro. Repositorio: [juangallardo19/Consumo\_Energia\_Residencial](https://github.com/juangallardo19/Consumo_Energia_Residencial).

### Fuentes de datos

| Fuente | Qué aporta | Formato |
| --- | --- | --- |
| UCI, Individual Household Electric Power Consumption | Consumo minuto a minuto: potencia, voltaje, intensidad y 3 submedidores; 2.075.259 filas | `.txt` comprimido, separado por `;` |
| Meteostat, estación París-Montsouris | Temperatura, humedad, viento y presión por hora | `.csv.gz` |
| API calendrier.api.gouv.fr | Festivos de Francia de 2006 a 2010 | JSON, uno por año |
| Eurostat nrg\_pc\_204 | Precio semestral del kWh para hogares en Francia | SDMX-CSV |

### Flujo del pipeline

`pipeline.py` corre todo con un solo comando y se detiene si la validación falla.

1. **Extracción con Scrapy:** descarga las 4 fuentes respetando robots.txt, con reintentos, fuente de respaldo y un manifiesto con la huella SHA-256 de cada archivo.
2. **Transformación con PySpark:** lee todo como texto, convierte tipos de forma explícita y aplica reglas de calidad físicas. No imputa: lo inválido se elimina y queda en `rechazados/` con su motivo.
3. **Carga:** genera el modelo estrella en CSV, Parquet y SQLite con claves primarias y foráneas.
4. **Validación:** 46 pruebas automáticas que deben pasar todas.
5. **ANOVA:** tres hipótesis sobre el consumo diario.

### Modelo estrella

Tiene 2 tablas de hechos y 5 dimensiones.

| Tabla | Tipo | Filas o contenido |
| --- | --- | --- |
| `Fact_Consumo_Hora` | Hechos | 34.151 horas con al menos 45 minutos medidos |
| `Fact_Consumo_Electrodomestico` | Hechos | 136.604 filas: cada hora por 4 zonas |
| `Dim_Fecha` | Dimensión | 1.826 días, con tipo de día, festivo y estación |
| `Dim_Clima` | Dimensión | 1.396 días con clima válido |
| `Dim_Hora`, `Dim_Tarifa`, `Dim_Electrodomestico` | Dimensiones | Hora del día, precio por semestre y zona de consumo |

El ETL eliminó 26.012 minutos nulos o físicamente imposibles y analizó 37.274 kWh en total.

### Resultados del ANOVA

Se analizaron 1.411 días completos con α = 0,05. Las tres hipótesis rechazan H₀, confirmadas también con Welch y Kruskal-Wallis.

| Hipótesis | Mayor consumo | Menor consumo | Efecto (η²) |
| --- | --- | --- | --- |
| H1 · Tipo de día | Fin de semana, 29,79 kWh/día | Laborable, 24,80 kWh/día | 0,049 (pequeño) |
| H2 · Estación | Invierno, 34,04 kWh/día | Verano, 17,42 kWh/día | 0,344 (grande) |
| H3 · Temperatura del día | Frío, 32,35 kWh/día | Cálido, 17,76 kWh/día | 0,250 (grande) |

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Lenguaje | Python 3.11 o superior |
| Extracción | Scrapy |
| Transformación | PySpark 4 con Java 17, pandas y pyarrow |
| Almacenamiento | CSV, Parquet y SQLite |
| Visualización | Power BI con 12 medidas DAX, que responden 10 requerimientos analíticos |
| Estadística | SciPy: ANOVA, Welch, Kruskal-Wallis, Shapiro-Wilk, Levene y Tukey HSD |
| Página web | Angular 22 con GSAP y Lenis; sus datos se extraen del `.pbix` con pbixray |

## 5. KUNTUR Logística


### Qué incluye la red

| Elemento | Detalle |
| --- | --- |
| Topología | Primero lineal, cada ciudad unida a la más cercana por presupuesto; luego en anillo, por pedido del profesor |
| Enlaces WAN | Seriales entre los routers de las cinco ciudades, como R-MOCOA, R-CALI y R-ARMENIA |
| Direccionamiento | LAN de clase B y WAN de clase A |
| Enrutamiento | OSPF entre las cinco sedes, con redistribución de rutas estáticas |
| Asignación de IP | Al inicio por DHCP; en la versión final, IP y gateway estáticos en todos los dispositivos |
| Servidores | Servidores independientes por ciudad, página web corporativa y servicio de correo (SMTP y POP3) |
| Inalámbrico | Puntos de acceso, portátiles con tarjeta inalámbrica y torres celulares 4G con su Central Office y subred propia en cada ciudad |
| IoT | Cámaras de vigilancia |
| Pruebas | Pedidos para la versión en anillo: dos escenarios de simulación y correo configurado en cada dispositivo |

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Simulador | Cisco Packet Tracer 9.0.1 |
| Configuración | Cisco IOS por línea de comandos: nombres, IP, OSPF, DHCP y contraseñas |
| Protocolos | OSPF, DHCP, DNS, HTTP, SMTP y POP3 |
| Documento | Informe académico en formato APA, con citas de RFC de OSPF, DHCP, SMTP, POP3 y direccionamiento privado |

La documentación enlazada guarda usuarios y contraseñas de los equipos, así que conviene no compartirla tal cual.

## 6. StreamChat

StreamChat es un chat grupal en tiempo real con indicador de «está escribiendo…», construido como 7 microservicios Java que se comunican por RabbitMQ y Apache Kafka. Todo se levanta con Docker Compose y se desplegó en AWS. Repositorio: [juangallardo19/Stream-Chat](https://github.com/juangallardo19/Stream-Chat).

Pregunta abierta: el repositorio no dice la materia ni los integrantes.

### Qué hace

- Varias personas entran a un grupo desde el navegador y se envían mensajes en tiempo real.
- Mientras alguien escribe, los demás ven «Ana está escribiendo…». El aviso desaparece unos 4 segundos después de dejar de teclear o al enviar el mensaje.
- Cada grupo está aislado: otro grupo no ve los mensajes ni el indicador.
- Cada mensaje se audita en Kafka y se guarda en PostgreSQL con estadísticas por grupo.
- La página trae bots que teclean y envían frases, y un panel de evidencia que cuenta eventos y transiciones. En una prueba, 527 eventos de tecleo produjeron solo 44 transiciones gracias al debounce.

### Microservicios

| Servicio | Función | Pruebas |
| --- | --- | --- |
| `chat_api` | Recibe `POST /message`, valida y publica en RabbitMQ; corre con 2 réplicas | 81 |
| `chat_backend` | Escucha RabbitMQ y entrega los mensajes al grupo por WebSocket (`/ws/chat`) | 100 |
| `audit_bridge` | Pasa cada mensaje de RabbitMQ al topic de Kafka `message_audit_log` | 38 |
| `analytics_service` | Lee Kafka y guarda en PostgreSQL las tablas `chat_groups` y `chat_messages` | 48 |
| `typing_api` | Recibe `POST /typing` y publica en el topic de Kafka `typing_events` | 70 |
| `typing_processor` | Aplica el debounce y publica `TYPING` o `STOPPED` en RabbitMQ (`status_updates`) | 112 |
| `status_backend` | Entrega el estado de escritura al grupo por WebSocket (`/ws/status`) | 82 |

En total son unas 7.000 líneas de Java y 531 pruebas unitarias.

### Los dos flujos

&#91;embedded content: StreamChat · flujo del mensaje y del tecleo\]

El mensaje y el tecleo solo comparten el navegador y Nginx. La auditoría sale del mismo RabbitMQ que entrega el mensaje, así que si Kafka se cae el chat sigue funcionando.

### Patrones y tolerancia a fallos

- `typing_processor` usa los patrones State (escribiendo o detenido), Strategy con Factory (ventana fija de inactividad) y Observer (publicar estados y métricas de debounce).
- Los servicios están organizados con puertos y adaptadores, por ejemplo `GroupBroadcaster` y `AuditLogPublisher`.
- Si se cae una réplica de `chat_api`, Nginx reintenta en la otra: en la prueba, 100 de 100 mensajes llegaron en orden.
- Si Kafka se cae, el mensaje espera en la cola de RabbitMQ y llega al volver. Si RabbitMQ se cae, los servicios descartan con aviso y se reconectan solos.

### Tecnologías

| Parte | Tecnología |
| --- | --- |
| Backend | Java 17 y Spring Boot 3.3.4 (Web, WebSocket, AMQP, Kafka, Data JPA, Validation, Actuator) |
| Mensajería | RabbitMQ 3.13 y Apache Kafka 7.6.1 (Confluent) con Zookeeper |
| Base de datos | PostgreSQL 15; en perfil `prod`, Hibernate solo valida el esquema |
| Frontend | HTML, CSS y JavaScript sin framework, servidos por Nginx, que también hace de gateway |
| Contenedores | Docker Compose con 16 contenedores, límites de CPU y memoria y usuario sin privilegios (`appuser`) |
| Pruebas | JUnit con Maven, un proyecto por servicio |
| Despliegue | AWS EC2 `t3.large` con Ubuntu 24.04, firewall nftables, SSH solo con llave, fail2ban y ajustes de kernel |
