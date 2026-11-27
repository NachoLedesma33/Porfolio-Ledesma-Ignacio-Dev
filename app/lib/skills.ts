import { BookOpen, Gauge, GitBranch, Network, PlugZap, Terminal, Workflow, type LucideIcon } from "lucide-react";

export type SvglRoute = string | { light: string; dark: string };

export type Skill = {
  name: string;
  url: string;
  category: string;
  svgl?: SvglRoute;
  emoji?: string;
  icon?: LucideIcon;
};

export const skills: Skill[] = [
  {
    name: "JavaScript",
    svgl: "/skills/javascript.svg",
    url: "https://developer.mozilla.org/es/docs/Web/JavaScript",
    category: "Frontend",
  },
  {
    name: "TypeScript",
    svgl: "/skills/typescript.svg",
    url: "https://www.typescriptlang.org/",
    category: "Frontend",
  },
  {
    name: "HTML",
    svgl: "/skills/html5.svg",
    url: "https://developer.mozilla.org/es/docs/Web/HTML",
    category: "Frontend",
  },
  {
    name: "CSS",
    svgl: "/skills/css.svg",
    url: "https://developer.mozilla.org/es/docs/Web/CSS",
    category: "Frontend",
  },
  {
    name: "ReactJS",
    svgl: {
      light: "/skills/react_light.svg",
      dark: "/skills/react_dark.svg",
    },
    url: "https://react.dev/",
    category: "Frontend",
  },
  {
    name: "Next Js",
    svgl: "/skills/nextjs_icon_dark.svg",
    url: "https://nextjs.org/",
    category: "Frontend",
  },
  {
    name: "Astro",
    svgl: {
      light: "/skills/astro-icon-light.svg",
      dark: "/skills/astro-icon-dark.svg",
    },
    url: "https://astro.build/",
    category: "Frontend",
  },
  {
    name: "Vite",
    svgl: "/skills/vite.svg",
    url: "https://vitejs.dev/",
    category: "Frontend",
  },
  {
    name: "TailwindCSS",
    svgl: "/skills/tailwindcss.svg",
    url: "https://tailwindcss.com/",
    category: "Frontend",
  },
  {
    name: "Bootstrap CSS",
    svgl: "/skills/bootstrap.svg",
    url: "https://getbootstrap.com/",
    category: "Frontend",
  },
  {
    name: "Node.js",
    svgl: "/skills/nodejs.svg",
    url: "https://nodejs.org/",
    category: "Backend",
  },
  {
    name: "NestJS",
    svgl: "/skills/nestjs.svg",
    url: "https://nestjs.com/",
    category: "Backend",
  },
  {
    name: "Java",
    svgl: "/skills/java.svg",
    url: "https://www.java.com/",
    category: "Backend",
  },
  {
    name: "Python",
    svgl: "/skills/python.svg",
    url: "https://www.python.org/",
    category: "Backend",
  },
  {
    name: "Spring Boot",
    svgl: "/skills/spring.svg",
    url: "https://spring.io/projects/spring-boot",
    category: "Backend",
  },
  {
    name: "Django",
    svgl: "/skills/django.svg",
    url: "https://www.djangoproject.com/",
    category: "Backend",
  },
  {
    name: "Flask",
    svgl: {
      light: "/skills/flask-light.svg",
      dark: "/skills/flask-dark.svg",
    },
    url: "https://flask.palletsprojects.com/",
    category: "Backend",
  },
  {
    name: "FastAPI",
    svgl: "/skills/fastapi.svg",
    url: "https://fastapi.tiangolo.com/",
    category: "Backend",
  },
  {
    name: "Hibernate",
    svgl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2359666C'%3E%3Ctitle%3EHibernate%3C/title%3E%3Cpath d='M5.365 0L9.98 7.994h8.95L14.31 0H5.366zm-.431.248L.46 7.994l4.613 8.008L9.55 8.24 4.934.248zm13.992 7.75l-4.475 7.76 4.617 7.992 4.471-7.744-4.613-8.008zm-4.905 8.006l-8.95.002L9.688 24h8.946l-4.615-7.994.001-.002Z'/%3E%3C/svg%3E",
    url: "https://hibernate.org/",
    category: "Backend",
  },
  {
    name: "PostgreSQL",
    svgl: "/skills/postgresql.svg",
    url: "https://www.postgresql.org/",
    category: "Database",
  },
  {
    name: "MySQL",
    svgl: {
      light: "/skills/mysql-icon-light.svg",
      dark: "/skills/mysql-icon-dark.svg",
    },
    url: "https://www.mysql.com/",
    category: "Database",
  },
  {
    name: "SQLite",
    svgl: "/skills/sqlite.svg",
    url: "https://www.sqlite.org/",
    category: "Database",
  },
  {
    name: "MongoDB",
    svgl: {
      light: "/skills/mongodb-icon-light.svg",
      dark: "/skills/mongodb-icon-dark.svg",
    },
    url: "https://www.mongodb.com/",
    category: "Database",
  },
  {
    name: "Docker",
    svgl: "/skills/docker.svg",
    url: "https://www.docker.com/",
    category: "DevOps & Tools",
  },
  {
    name: "AWS",
    svgl: {
      light: "/skills/aws_light.svg",
      dark: "/skills/aws_dark.svg",
    },
    url: "https://aws.amazon.com/",
    category: "DevOps & Tools",
  },
  {
    name: "Git",
    svgl: "/skills/git.svg",
    url: "https://git-scm.com/",
    category: "DevOps & Tools",
  },
  {
    name: "Github",
    svgl: {
      light: "/skills/github_light.svg",
      dark: "/skills/github_dark.svg",
    },
    url: "https://github.com/",
    category: "DevOps & Tools",
  },
  {
    name: "GitLab",
    svgl: "/skills/gitlab.svg",
    url: "https://gitlab.com/",
    category: "DevOps & Tools",
  },
  {
    name: "BASH",
    svgl: {
      light: "/skills/bash.svg",
      dark: "/skills/bash_dark.svg",
    },
    url: "https://www.gnu.org/software/bash/",
    category: "DevOps & Tools",
  },
  {
    name: "GraphQL",
    svgl: "/skills/graphql.svg",
    url: "https://graphql.org/",
    category: "DevOps & Tools",
  },
  {
    name: "CLI",
    icon: Terminal,
    url: "https://github.com/topics/cli",
    category: "DevOps & Tools",
  },
  {
    name: "MCP",
    icon: PlugZap,
    url: "https://modelcontextprotocol.io/",
    category: "DevOps & Tools",
  },
  {
    name: "Context7",
    icon: BookOpen,
    url: "https://context7.com/",
    category: "DevOps & Tools",
  },
  {
    name: "Graphify",
    icon: Network,
    url: "https://github.com/Graphify-Labs/graphify",
    category: "DevOps & Tools",
  },
  {
    name: "Agent Harness",
    icon: Workflow,
    url: "https://docs.langchain.com/oss/python/langgraph/overview",
    category: "DevOps & Tools",
  },
  {
    name: "GitHub Actions",
    icon: GitBranch,
    url: "https://docs.github.com/en/actions",
    category: "DevOps & Tools",
  },
  {
    name: "Vercel",
    svgl: {
      light: "https://svgl.app/library/vercel.svg",
      dark: "https://svgl.app/library/vercel_dark.svg",
    },
    url: "https://vercel.com/docs",
    category: "DevOps & Tools",
  },
  {
    name: "Playwright",
    svgl: "https://svgl.app/library/playwright.svg",
    url: "https://playwright.dev/",
    category: "DevOps & Tools",
  },
  {
    name: "Lighthouse CI",
    icon: Gauge,
    url: "https://github.com/GoogleChrome/lighthouse-ci",
    category: "DevOps & Tools",
  },
];
