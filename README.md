# Ignacio Ledesma — Full Stack Developer

[Portafolio en vivo](https://ignacio-ledesma.dev) · [GitHub](https://github.com/NachoLedesma33) · [LinkedIn](https://www.linkedin.com/in/nacho-ledesma) · [Código de este portafolio](https://github.com/NachoLedesma33/Porfolio-Ledesma-Ignacio-Dev)

---

## Carta de presentación

Hola, soy Ignacio Ledesma, desarrollador Full Stack con aproximadamente cinco años de experiencia construyendo aplicaciones web de principio a fin. Me interesa el producto terminado: una interfaz cuidada, una API predecible, datos bien modelados y un despliegue que no sorprenda al día siguiente. Trabajo principalmente con TypeScript, React y Next.js, pero muevo con soltura Python, Java, Node.js y bases de datos relacionales y NoSQL.

Este portafolio es, justamente, la mejor carta de presentación que puedo dar: no es una lista de nombres, es una colección de proyectos desplegados, con repositorio abierto, decisiones técnicas visibles y una interfaz que se recorre como si fuera una historia. La navegación tipo swipe con Swiper y `EffectCube` no es un adorno: es la forma de ordenar mi trayectoria en secciones — inicio, sobre mí, experiencia, proyectos, habilidades, certificados y contacto — sin perder el contexto de la página.

### Cómo trabajo

- **Contrato claro en la frontera.** Prefiero TypeScript estricto, validación explícita en los límites y errores que no filtran detalles internos. En el formulario de contacto eso se traduce en type guards, límite de cuerpo, sanitización de caracteres de control, escape HTML, honeypot y rate limiting con fallback acotado.
- **Rendimiento como requisito, no como ajuste final.** Uso Next.js App Router con Turbopack, separación deliberada de componentes cliente/servidor, importes dinámicos donde conviene e imágenes locales optimizadas. El reporte de Web Vitals y Lighthouse CI forman parte del pipeline, no de una revisión manual posterior.
- **Calidad verificable.** ESLint, Jest + Testing Library, build de producción y Lighthouse corren en GitHub Actions antes de considerar listo un cambio. El workflow deja el informe como artefacto para poder discutirlo con evidencia.
- **Accesibilidad y detalle.** Trabajo con criterios WCAG 2.2 AA: foco visible, navegación por teclado, estados de error anunciados, contraste suficiente y respeto por `prefers-reduced-motion`.
- **Seguridad proporcionada al contexto.** No basta con "funciona". Valido entradas, limito abuso, evito exponer configuración y mantengo secretos fuera del repositorio.

### Stack principal

| Área | Tecnologías |
| --- | --- |
| Frontend | React 19, Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, Swiper 12, Radix UI, Zustand, Recharts, Monaco Editor |
| Backend | Node.js, Express, Python (FastAPI, Flask, Django), Java, Spring Boot, Hibernate |
| Datos | PostgreSQL, MySQL, SQLite, MongoDB, IndexedDB/Dexie |
| Infra y calidad | Docker, GitHub Actions, Vercel, Jest, Testing Library, ESLint, Playwright, Lighthouse CI |
| Herramientas de trabajo | Git, CLI/Bash, MCP, Context7, Graphify, agent harnesses y flujos asistidos por IA aplicados a código real |

### Proyectos destacados

- **[Blue Velvet](https://blue-velvet-pastry-house.vercel.app/)** — plataforma de pedidos para pastelería artesanal: catálogo, personalización y experiencia responsive de compra. [Repo](https://github.com/NachoLedesma33/Blue-Velvet)
- **[QueryLab](https://querylab-blush.vercel.app/)** — laboratorio interactivo de SQL y GraphQL con 30 ejercicios guiados, interfaz React/Vite y backend Java/Spring Boot. [Repo](https://github.com/NachoLedesma33/querylab)
- **[Dev-News](https://dev-news-taupe.vercel.app/)** — lector de Hacker News con búsqueda, marcadores persistentes, fallback ante caídas y backend serverless Python/FastAPI con caché. [Repo](https://github.com/NachoLedesma33/Dev-news)
- **[TyperReflex](https://typer-reflex.vercel.app/)** — test de mecanografía con métricas WPM/precisión, persistencia, gráficos, heatmap de errores, themes y PWA offline. [Repo](https://github.com/NachoLedesma33/TyperReflex)
- **[Bash.practice](https://practica-examenes-universitarios-li.vercel.app/)** — preparación práctica de comandos Linux y administración básica para exámenes universitarios. [Repo](https://github.com/NachoLedesma33/PracticaExamenesUniversitariosLinux)
- **[Expense Tracker](https://expense-tracker-ten-tau-16.vercel.app)** — finanzas personales con Django 5, HTMX, Chart.js y PostgreSQL. [Repo](https://github.com/NachoLedesma33/Expense-tracker)
- **[CodeReflex](https://code-reflex-lac.vercel.app/)** — entrenamiento técnico con typing de código real, problemas guiados, Monaco, XP y heatmaps. Actualmente en progreso. [Repo](https://github.com/NachoLedesma33/CodeReflex)

También desarrollé juegos como **Pac-Man**, **Tetris**, **Lights Out**, **Buscaminas Arcade**, **Tateti** y **2048**, donde exploré Canvas API, Web Audio, resolución algorítmica y estado global con React/Zustand. Están en la sección de extras del portafolio; son una forma de practicar restricciones reales sin perder el componente lúdico.

### Formación y certificaciones

Certificaciones registradas en el portafolio: **Python Sin Fronteras**, **Universidad Java**, **TypeScript**, **Desarrollo Frontend** y **JavaScript**. Además, el trabajo diario con repositorios propios me ha servido como formación continua en despliegue, observabilidad, CI y diseño de interfaces.

### Contacto

Si querés ver algo en funcionamiento, recorré el portafolio en [ignacio-ledesma.dev](https://ignacio-ledesma.dev). Para hablar de un proyecto, una idea o una vacante, usá el formulario de contacto de la sección **Contacto**; veo el mensaje en el email configurado y respondo a la brevedad. También podés escribirme por [LinkedIn](https://www.linkedin.com/in/nacho-ledesma) o revisar mi actividad en [GitHub](https://github.com/NachoLedesma33).

Gracias por leer hasta acá. Si buscás alguien que entienda el ciclo completo — diseñar, implementar, probar, desplegar y explicar — estoy listo para conversar.

---

## Ejecutar el proyecto localmente

Requisitos: Node.js y npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

La app queda disponible en `http://localhost:3000` salvo que se indique otro puerto con `npm run dev -- -p <puerto>`.

### Scripts

```bash
npm run dev     # desarrollo con Turbopack
npm run build   # build de producción
npm run start   # servidor de producción
npm run lint    # ESLint
npm test        # Jest + Testing Library
```

### Variables de entorno

| Variable | Uso |
| --- | --- |
| `RESEND_API_KEY` | Envío de emails del formulario de contacto |
| `CONTACT_TO_EMAIL` | Destinatario de los mensajes |
| `CONTACT_FROM` | Remitente verificado en Resend |
| `SITE_URL` | URL canónica, sitemap y robots |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Rate limiting persistente; sin ellos se usa fallback en memoria |

### Estructura relevante

- `app/` — App Router, secciones, componentes y hooks.
- `app/api/contact/route.ts` — endpoint del formulario con validación y protección contra abuso.
- `app/lib/` — datos de proyectos, habilidades y certificaciones.
- `.github/workflows/lighthouse.yml` — pipeline de lint, tests, build y Lighthouse CI.
- `docs/ROADMAP.md` — plan de performance, contenido, legal, E2E y seguridad diferida.
