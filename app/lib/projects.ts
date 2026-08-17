export type ProjectCategory = "Proyectos" | "Juegos (extras para tu diversión)";

export type Project = {
  title: string;
  subtitle?: string;
  description: string;
  tech: string[];
  status: string;
  link: string;
  repo?: string;
  images?: string[];
};

export const projectsByCategory: Record<ProjectCategory, Project[]> = {
  "Proyectos": [
    {
      title: "Blue Velvet",
      description: "Plataforma web para la pastelería Blue Velvet, especializada en la venta de tortas, postres y dulces artesanales. Incluye catálogo de productos con imágenes detalladas, sistema de pedidos personalizados, y una interfaz moderna y responsive para una experiencia de compra fluida.",
      tech: ["TypeScript", "React", "Next.js", "JavaScript", "CSS", "HTML"],
      status: "Completado",
      link: "https://blue-velvet-pastry-house.vercel.app/",
      repo: "https://github.com/NachoLedesma33/Blue-Velvet",
      images: ["/blue-velvet/1placeholder2.webp", "/blue-velvet/2bluevelvet.webp", "/blue-velvet/3bluevelvet.webp", "/blue-velvet/4bluevelvet.webp", "/blue-velvet/5bluevlevet.webp", "/blue-velvet/6bluevelvet.webp", "/blue-velvet/7bluevelvet.webp"],
    },
    {
      title: "TyperReflex",
      description: "Test de mecanografía minimalista inspirado en monkeytype para medir WPM, precisión y consistencia. Incluye modos tiempo, palabras, zen y práctica dedicada, historial persistente con récords personales, gráficos de evolución y heatmap de errores (recharts), temas de fondo y paletas de acento, atajos de teclado, settings persistentes y PWA instalable con soporte offline.",
      tech: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "CSS", "JavaScript", "HTML", "PWA", "Radix UI", "Recharts"],
      status: "Completado",
      link: "https://typer-reflex.vercel.app/",
      repo: "https://github.com/NachoLedesma33/TyperReflex",
      images: [
        "/typer-reflex/1placeholdertyperflex.png",
        "/typer-reflex/2typerreflex.png",
        "/typer-reflex/3typerreflex.png",
        "/typer-reflex/4typerreflex.png",
        "/typer-reflex/5typerreflex.png",
        "/typer-reflex/6typerreflex.png",
      ],
    },
    {
      title: "QueryLab",
      description: "Laboratorio interactivo de consultas SQL/GraphQL: una aplicación completa para explorar bases de datos, aprender SQL y practicar consultas a través de 30 ejercicios guiados.",
      tech: ["TypeScript", "React", "Vite", "Java", "Spring Boot", "CSS", "JavaScript", "Dockerfile", "HTML"],
      status: "Completado",
      link: "https://querylab-blush.vercel.app/",
      repo: "https://github.com/NachoLedesma33/querylab",
      images: ["/querylab/1placeholderquerylab.webp", "/querylab/2querylab.webp", "/querylab/3querylab.webp", "/querylab/4querylab.webp", "/querylab/5querylab.webp"],
    },
    {
      title: "En Ritmo",
      description: "Dashboard interactivo para el seguimiento y análisis de productividad personal. Implementa métricas en tiempo real, gráficos dinámicos y sistema de gestión de tareas con interfaz moderna y responsive diseñada para optimizar el rendimiento diario.",
      tech: ["TypeScript", "CSS3", "TailwindCSS", "HTML", "React", "Vite", "PWA"],
      status: "Completado",
      link: "https://dashboard-productividad-ledesma.vercel.app/",
      repo: "https://github.com/NachoLedesma33/dashboard-productividad",
      images: ["/dashboard-productividad/1placeholderenritmo.webp", "/dashboard-productividad/2enritmo.webp", "/dashboard-productividad/3enritmo.webp", "/dashboard-productividad/4enritmo.webp"],
    },
    {
      title: "Dev-News",
      description: "Lector moderno y optimizado de Hacker News desarrollado con Next.js 15 (App Router) y Tailwind CSS v4. Soporta búsqueda integrada, filtrado por marcadores persistentes en local storage, fallback automático con datos mock ante caídas del servidor y una integración fluida con un backend serverless en Python/FastAPI desplegado en Vercel para alto rendimiento y caching eficiente.",
      tech: ["Next.js 15", "React", "FastAPI", "Python", "Tailwind v4", "TypeScript"],
      status: "Completado",
      link: "https://dev-news-taupe.vercel.app/",
      repo: "https://github.com/NachoLedesma33/Dev-news",
      images: [
        "/dev-news/1placeholderdevnews.webp",
        "/dev-news/2devnews.webp",
        "/dev-news/3devnews.webp",
        "/dev-news/4devnews.webp",
        "/dev-news/5devnews.webp"
      ],
    },
    {
      title: "Expense Tracker",
      description: "Aplicación interactiva y responsive para el control de gastos y finanzas personales. Permite registrar ingresos y egresos, categorizar transacciones en tiempo real, visualizar reportes financieros dinámicos y gestionar presupuestos de manera inteligente para optimizar el rendimiento económico diario.",
      tech: ["Django 5.0", "Tailwind CSS 4", "HTMX", "Chart.js", "PostgreSQL"],
      status: "Completado",
      link: "https://expense-tracker-ten-tau-16.vercel.app",
      repo: "https://github.com/NachoLedesma33/Expense-tracker",
      images: [
        "/transactions/1tranactionplaceholder.webp",
        "/transactions/2transaction.webp",
        "/transactions/3transaction.webp",
        "/transactions/4transation.webp",
        "/transactions/5transaction.webp",
        "/transactions/6transaction.webp"
      ],
    },
    {
      title: "CodeReflex",
      description: "Plataforma interactiva de entrenamiento técnico para desarrolladores. Combina el speed typing de código real (Reflex Typing) con la resolución guiada de problemas de algoritmos (Guided Problems). Cuenta con editor Monaco integrado, sistema de gamificación con logros (XP), heatmaps de actividad y soporte multi-lenguaje.",
      tech: ["Next.js 16", "TypeScript", "Monaco Editor", "Zustand", "Tailwind CSS v4", "Zod"],
      status: "En progreso",
      link: "https://code-reflex-lac.vercel.app/",
      repo: "https://github.com/NachoLedesma33/CodeReflex",
      images: [
        "/code-reflex/1placeholdercodereflex.webp",
        "/code-reflex/2codeflex.webp",
        "/code-reflex/3codereflex.webp",
        "/code-reflex/4codereflex.webp",
        "/code-reflex/5codereflex.webp"
      ],
    },
    {
      title: "Bash.practice",
      description: "Aplicación web para practicar comandos y conceptos de Linux orientados a exámenes universitarios. Permite repasar ejercicios prácticos de terminal, administración básica del sistema y resolución guiada de problemas, con una interfaz moderna y responsive construida para facilitar el estudio autónomo.",
      tech: ["Vite 8", "React 19", "TypeScript 6", "Zustand 5", "Tailwind CSS v4", "lucide-react"],
      status: "Completado",
      link: "https://practica-examenes-universitarios-li.vercel.app/",
      repo: "https://github.com/NachoLedesma33/PracticaExamenesUniversitariosLinux",
      images: [
        "/SO-practicas-linux/1placeholderpracticaslinux.webp",
        "/SO-practicas-linux/2practicalinux.webp",
        "/SO-practicas-linux/3practicalinux.webp",
        "/SO-practicas-linux/4practicalinux.webp",
        "/SO-practicas-linux/5practicalinux.webp"
      ],
    },
    {
      title: "MatchFlow",
      description: "Sistema de emparejamiento en tiempo real con algoritmos híbridos para gaming competitivo. Encuentra teammates perfectos para tus juegos favoritos al instante. Soporta 12 juegos populares incluyendo Valorant, League of Legends, CS2, Dota 2 y más.",
      tech: ["Node.js", "TypeScript", "Express", "Socket.io", "React", "Vite", "Tailwind CSS"],
      status: "En progreso",
      link: "https://matchflow-one.vercel.app/",
      repo: "https://github.com/NachoLedesma33/matchflow",
      images: ["/matflow/1mateflowplaceholder.webp", "/matflow/2matflow.webp", "/matflow/3matflow.webp", "/matflow/4matflow.webp", "/matflow/5matflow.webp"],
    },
    {
      title: "Simulador de Carrera IT",
      description: "Simulador interactivo y no lineal de carrera en tecnología. Toma decisiones, desarrolla habilidades, gestiona el estrés y alcanza la cima: de Trainee a CTO. Desarrollado con Flask y Python, incluye motor de decisiones, eventos aleatorios y sistema de logros.",
      tech: ["Python", "Flask", "JavaScript", "HTML5", "CSS3"],
      status: "Completado",
      link: "https://nacholedesma.pythonanywhere.com/",
      repo: "https://github.com/NachoLedesma33/Simulador-de-Carrera-IT",
      images: [
        "/carrera-IT/1ITplaceholder.webp",
        "/carrera-IT/2IT.webp",
        "/carrera-IT/3IT.webp",
        "/carrera-IT/4IT.webp",
        "/carrera-IT/5IT.webp",
        "/carrera-IT/6IT.webp"
      ],
    },
    {
      title: "Ejercicios de Python",
      description: "Aplicación web interactiva para practicar programación en Python con un editor de código profesional directamente en el navegador. Incluye una amplia variedad de ejercicios interactivos sobre matemáticas, métodos numéricos y ciencia de datos. Utiliza WebAssembly (Pyodide) para ejecutar el código localmente de forma segura y sin necesidad de un servidor backend.",
      tech: ["Next.js", "React", "TypeScript", "Pyodide", "Monaco Editor", "Tailwind CSS"],
      status: "Completado",
      link: "https://python-excercises.vercel.app/",
      repo: "https://github.com/NachoLedesma33/python-excercises",
      images: [
        "/python-excercises/1pythonexcercisesplaceholder.webp",
        "/python-excercises/2pythonexcercises.webp",
        "/python-excercises/3pythonexercises.webp",
        "/python-excercises/4pythonexercises.webp",
        "/python-excercises/5pythonexcersices.webp",
        "/python-excercises/Screenshot 2026-05-23 185928.webp"
      ],
    },
    {
      title: "API Client",
      description: "Cliente API ligero e interactivo construido con Astro y React. Inspirado en Postman, permite enviar solicitudes HTTP, gestionar colecciones, trabajar con variables de entorno, importar/exportar cURL y soportar OpenAPI 3.0. Con arquitectura Astro Islands para rendimiento óptimo.",
      tech: ["Astro", "React", "TypeScript", "TailwindCSS", "Zustand", "Dexie", "IndexedDB"],
      status: "Completado",
      link: "https://client-api-interactive.vercel.app/",
      repo: "https://github.com/NachoLedesma33/client-api-interactive",
      images: ["/api-client/1placeholder-api-client-v2.webp", "/api-client/2api-client.webp", "/api-client/3api-client.webp", "/api-client/4api-client.webp", "/api-client/5api-client.webp"],
    },
    {
      title: "CraftUI",
      description: "Librería de componentes UI modernos, accesibles y altamente personalizables. Diseñada para acelerar el desarrollo frontend con componentes listos para usar, animaciones fluidas, soporte para modo oscuro y una estética premium. Proyecto en proceso de desarrollo.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      status: "En progreso",
      link: "https://craft-ui-iml.vercel.app/",
      repo: "https://github.com/NachoLedesma33/CraftUI",
      images: ["/craftUI/1craftUIPlaceholder.webp"],
    },
    {
      title: "AlgoViz",
      description: "Herramienta educativa interactiva para visualizar y entender el funcionamiento de algoritmos de ordenamiento y búsqueda. Permite observar paso a paso cómo operan diferentes algoritmos con controles de velocidad y animaciones fluidas.",
      tech: ["TypeScript", "CSS3", "TailwindCSS", "HTML", "React", "Vite"],
      status: "Completado",
      link: "https://simulador-visual-de-algoritmos-lede.vercel.app/",
      repo: "https://github.com/NachoLedesma33/Simulador-Visual-de-Algoritmos",
      images: ["/visualizador-algoritmos/1placeholderalgoviz.webp", "/visualizador-algoritmos/2algoviz.webp", "/visualizador-algoritmos/3algoviz.webp", "/visualizador-algoritmos/4algoviz.webp", "/visualizador-algoritmos/5algoviz.webp", "/visualizador-algoritmos/6algoviz.webp", "/visualizador-algoritmos/7algoviz.webp"],
    },
    {
      title: "Budget App",
      description: "Aplicación web para gestión de presupuestos personales desarrollada con HTML5, CSS3 y JavaScript puro. Interfaz moderna y responsive con gráficos interactivos, categorización de gastos y análisis financiero en tiempo real.",
      tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
      status: "Completado",
      link: "https://nacholedesma33.github.io/budgetApp/",
      repo: "https://github.com/NachoLedesma33/budgetApp",
      images: ["/budget-app/PlaceholderBudget.webp", "/budget-app/2budget.webp", "/budget-app/3budget.webp"],
    },
  ],
  "Juegos (extras para tu diversión)": [
    {
      title: "Pac-Man",
      description: "Recreación fiel del clásico arcade de los 80 con mecánicas originales: comé puntos, evitá fantasmas, usá power pellets y recogé frutas para sumar puntos extra. Incluye 3 niveles de dificultad progresiva, mapa clásico, sistema de puntuación, animaciones fluidas con Canvas API y efectos de sonido con Web Audio API.",
      tech: ["React 19", "TypeScript", "CSS", "Tailwind CSS", "Vite", "Web Audio API", "Lucide React"],
      status: "Completado",
      link: "https://pac-man-iota.vercel.app",
      repo: "https://github.com/NachoLedesma33/Pac-Man",
      images: [
        "/pac-man/1placeholderpacman.webp",
        "/pac-man/2pacman.webp",
        "/pac-man/3pacman.webp",
        "/pac-man/4pacman.webp",
        "/pac-man/5pacman.webp",
        "/pac-man/6pacman.webp",
        "/pac-man/7pacman.webp",
      ],
    },
    {
      title: "Tetris",
      description: "Juego clásico de Tetris implementado con React 18, TypeScript y Vite. Incluye mecánicas de caída de piezas, rotación, líneas completas, sistema de puntuación y modos de juego múltiples. Gráficos 2D con Canvas API y controles responsivos.",
      tech: ["React 18", "TypeScript", "Vite", "Three.js", "Zustand", "Web Audio API"],
      status: "Completado",
      link: "https://tetris-game-li.vercel.app/",
      repo: "https://github.com/NachoLedesma33/tetris-game-li",
      images: [
        "/tetris-game/1placeholdertetris.png",
        "/tetris-game/2tetrisgame.png",
        "/tetris-game/3tetrisgame.png",
        "/tetris-game/4tetrisgame.png",
      ],
    },
    {
      title: "Lights Out",
      description: "Juego clásico de rompecabezas Lights Out implementado con React 19 y TypeScript. El tablero consiste en una cuadrícula de luces que deben apagarse todas para ganar. Incluye múltiples resolutores algorítmicos: BFS, A* y álgebra lineal sobre GF(2), además de animaciones fluidas con Framer Motion, estado global con Zustand y componentes de UI con Radix.",
      tech: ["React 19", "TypeScript", "Vite 8", "Tailwind CSS v4", "Framer Motion", "Zustand", "Radix UI", "React Router v6", "BFS", "A*"],
      status: "Completado",
      link: "https://lights-out-game-iml.vercel.app/",
      repo: "https://github.com/NachoLedesma33/LightsOut-Game",
      images: [
        "/lightsouts/1placeholderlightsout.webp",
        "/lightsouts/2lightsouts.webp",
        "/lightsouts/3lightsouts.webp",
        "/lightsouts/4lightsouts.webp",
        "/lightsouts/5lightsouts.webp",
        "/lightsouts/6lightsouts.webp",
        "/lightsouts/7lightouts.webp",
        "/lightsouts/8lightsouts.webp",
        "/lightsouts/9lightsouts.webp",
        "/lightsouts/10lightsouts.webp"
      ],
    },
    {
      title: "Buscaminas Arcade",
      description: "Recreación retro del legendario juego de lógica, rediseñado con estética de máquina arcade de los 80. Cuenta con luces de neón dinámicas, selector de dificultad, cronómetro, contador de minas interactivo y un panel de control con palanca física animada para cambiar de modo de juego.",
      tech: ["React", "JavaScript", "Vite", "CSS3", "HTML5"],
      status: "Completado",
      link: "https://busca-minas-liart.vercel.app/",
      repo: "https://github.com/NachoLedesma33/Busca-minas",
      images: [
        "/game-minesweeper/1placeholderbuscaminas.webp",
        "/game-minesweeper/2buscaminas.webp",
        "/game-minesweeper/3buscaminas.webp",
        "/game-minesweeper/4buscaminas.webp",
        "/game-minesweeper/5buscaminas.webp"
      ],
    },
    {
      title: "Tateti Arcade 3D",
      description: "Tres en Raya arcade retro en 3D con múltiples tableros (3x3, 4x4, 6x6), IA con dificultades (fácil, medio, difícil con Minimax + poda alfa-beta), modo PvP local, marcador persistente en localStorage, escena 3D con plataforma de neón, fichas animadas, línea ganadora luminosa, FX de bloom, scanlines, aberración cromática y audio sintetizado con Web Audio API.",
      tech: ["Vite 8", "React 19", "React Three Fiber 9", "three.js", "drei", "postprocessing", "TailwindCSS 4", "Playwright"],
      status: "Completado",
      link: "https://tateti-game-xi.vercel.app/",
      repo: "https://github.com/NachoLedesma33/tateti-game",
      images: [
        "/tateti-game/1placeholdertateti.png",
        "/tateti-game/2tateti .png",
        "/tateti-game/3tateti.png",
        "/tateti-game/4tateti.png",
        "/tateti-game/5tateti.png",
        "/tateti-game/6tateti .png",
        "/tateti-game/7tateti.png",
      ],
    },
    {
      title: "Game 2048",
      description: "¡Bienvenido al clásico juego 2048 implementado con HTML, CSS y JavaScript puro! Este proyecto es una versión moderna y responsive del popular juego de rompecabezas numérico con interfaz limpia, sistema de puntuación, tema claro/oscuro y compatible con teclado y pantallas táctiles.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      status: "Completado",
      link: "https://nacholedesma33.github.io/Game-2048/",
      repo: "https://github.com/NachoLedesma33/Game-2048",
      images: ["/game-2048/placeholder.webp", "/game-2048/2.webp", "/game-2048/3.webp", "/game-2048/4.webp"],
    },
    {
      title: "Snake Game",
      description: "¡Clásico juego de la serpiente implementado con HTML5, CSS3 y JavaScript puro! Este proyecto recrea el icónico juego arcade con movimiento fluido, sistema de puntuación, niveles progresivos, controles de teclado responsive y diseño moderno adaptable a diferentes dispositivos.",
      tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      status: "Completado",
      link: "https://nacholedesma33.github.io/Snake-Game/",
      repo: "https://github.com/NachoLedesma33/Snake-Game",
      images: ["/game-snake/1placeholder.webp", "/game-snake/2snake.webp", "/game-snake/3snake.webp"],
    }
  ]
};

export const projectCategories: ProjectCategory[] = ["Proyectos", "Juegos (extras para tu diversión)"];

export function getProjectCount(): number {
  return Object.values(projectsByCategory).reduce((sum, arr) => sum + arr.length, 0);
}
