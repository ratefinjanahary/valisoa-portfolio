export interface Project {
  id: string;
  title: string;
  image?: string;
  gallery?: string[];
  tech: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "restau-manager",
    title: "Instaplate",
    tech: ["React", "Zustand", "Express", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/resto-mgm-api.git",
  },
  {
    id: "lumina",
    title: "Lumina",
    tech: ["React", "TS", "Prisma", "Express", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/sales-mgm-api.git",
  },
  {
    id: "bibli",
    title: "Bibli",
    image: "/images/bibli-cover.png",
    gallery: [
      "/images/projects/bibli/hero-section.png",
      "/images/projects/bibli/borrowing-area-chart.png",
      "/images/projects/bibli/borrowing-bar-chart.png",
      "/images/projects/bibli/login-page.png",
      "/images/projects/bibli/books.png",
      "/images/projects/bibli/borrowings.png",
    ],
    tech: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/library-app-api.git"
  },
  {
    id: "pomodoro-app",
    title: "Devpulse",
    image: "",
    gallery: [],
    tech: ["Nextjs","React", "FastAPI", "JWT", "OAuth 2.0"],
    github: "https://github.com/ratefinjanahary/devpulse-api.git"
  },
  {
    id: "talk-to-talk",
    title: "Pressup",
    image: "",
    gallery: [],
    tech: ["Nextjs", "WebSocket", "Socket.io", "NestJS"]
  },
  {
    id: "valiha-thesis",
    title: "Valiha",
    gallery: [],
    tech: ["Next.js", "NestJS", "GoogleGenAI", "Prisma"],
    github: "https://github.com/ratefinjanahary/valiha-memoire-api.git"
  }
];
