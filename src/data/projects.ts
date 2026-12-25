export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  gallery?: string[];
  tech: string[];
  link?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "restau-manager",
    title: "Instaplate",
    description: "Application de gestion de commandes avec logique de panier complexe.",
    longDescription: "Une solution complète pour restaurants incluant une gestion de panier dynamique, synchronisation en temps réel des commandes et un dashboard administrateur robuste. Développé avec React TS et une architecture Backend scalable.",
    image: "",
    tech: ["React", "Zustand", "Express", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/resto-mgm-api.git",
  },
  {
    id: "lumina",
    title: "Lumina",
    description: "Outil d'analyse et de statistiques de vente à moyenne performance",
    longDescription: "Plateforme de visualisation de données transformant les chiffres bruts en insights exploitables. Utilise des graphiques interactifs pour suivre les performances commerciales en temps réel.",
    image: "",
    tech: ["React", "TS", "Prisma", "Express", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/sales-mgm-api.git",
  },
  {
    id: "bibli",
    title: "Bibli",
    description: "Système intelligent de gestion de bibliothèque.",
    longDescription: "Gestion simplifiée des emprunts, retours et inventaire de livres. Inclut un moteur de recherche performant et une gestion fine des utilisateurs et des stocks.",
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
    description: "Outil de suivi de productivité basé sur la méthode Pomodoro.",
    longDescription: "Application de productivité permettant de gérer des sessions de travail et de repos selon la méthode Pomodoro. Inclut un tableau de bord avec statistiques détaillées, suivi des tâches accomplies et historique des sessions pour une meilleure gestion du temps.",
    image: "",
    gallery: [],
    tech: ["Nextjs","React", "FastAPI", "JWT", "OAuth 2.0"],
    github: "https://github.com/ratefinjanahary/devpulse-api.git"
  },
  {
    id: "talk-to-talk",
    title: "Pressup",
    description: "App web push 2 talk pour parler à plusieurs utilisateurs sur la même fréquence.",
    longDescription: "Application de communication en temps réel permettant à plusieurs utilisateurs de se connecter sur une même 'fréquence' pour échanger instantanément. Fonctionne comme un talkie-walkie moderne avec des salons vocaux et textuels, idéal pour les équipes, les gamers ou les communautés.",
    image: "",
    gallery: [],
    tech: ["Nextjs", "WebSocket", "Socket.io", "NestJS"]
  }
];
