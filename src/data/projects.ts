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
    title: "InstaPlate",
    description: "Application de gestion de commandes avec logique de panier complexe.",
    longDescription: "Une solution complète pour restaurants incluant une gestion de panier dynamique, synchronisation en temps réel des commandes et un dashboard administrateur robuste. Développé avec React TS et une architecture Backend scalable.",
    image: "/images/insta-plate-cover.png",
    gallery: [
      "/images/projects/instaplate/login.png",
      "/images/projects/instaplate/turnover.png",
      "/images/projects/instaplate/bestselling.png",
      "/images/projects/instaplate/neworder.png",
      "/images/projects/instaplate/basket.png",
      "/images/projects/instaplate/payment.png"
    ],
    tech: ["React", "TS", "Daisyui", "TailwindCSS", "Zustand", "Node.js", "Express", "SQL", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/resto-mgm-api.git",
  },
  {
    id: "lumina",
    title: "Lumina",
    description: "Outil d'analyse et de statistiques de vente à moyenne performance",
    longDescription: "Plateforme de visualisation de données transformant les chiffres bruts en insights exploitables. Utilise des graphiques interactifs pour suivre les performances commerciales en temps réel.",
    image: "/images/lumina-cover.png",
    gallery: [
      "/images/projects/lumina/login-page.png",
      "/images/projects/lumina/dashboard.png",
      "/images/projects/lumina/sales-list.png",
      "/images/projects/lumina/new-sale.png",
      "/images/projects/lumina/profile-page.png",
    ],
    tech: ["React", "TS", "Shadcn", "TailwindCSS", "Prisma", "Node.js", "Express", "PostgreSQL"],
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
    tech: ["Next.js","React TS", "Shadcn", "TailwindCSS", "Node.js", "NestJS", "Prisma", "PostgreSQL"],
    github: "https://github.com/ratefinjanahary/library-app-api.git"
  },
  {
    id: "pomodoro-app",
    title: "Devpulse",
    description: "Outil de suivi de productivité basé sur la méthode Pomodoro.",
    longDescription: "Application de productivité permettant de gérer des sessions de travail et de repos selon la méthode Pomodoro. Inclut un tableau de bord avec statistiques détaillées, suivi des tâches accomplies et historique des sessions pour une meilleure gestion du temps.",
    image: "",
    gallery: [],
    tech: ["Nextjs","React", "TS", "TailwindCSS", "Zustand", "FastAPI", "Python", "PostgreSQL", "JWT", "OAuth 2.0"],
    github: "https://github.com/ratefinjanahary/devpulse-api.git"
  },
  {
    id: "talk-to-talk",
    title: "PressUp",
    description: "App web push 2 talk pour parler à plusieurs utilisateurs sur la même fréquence.",
    longDescription: "Application de communication en temps réel permettant à plusieurs utilisateurs de se connecter sur une même 'fréquence' pour échanger instantanément. Fonctionne comme un talkie-walkie moderne avec des salons vocaux et textuels, idéal pour les équipes, les gamers ou les communautés.",
    image: "",
    gallery: [],
    tech: ["Nextjs","React", "TS", "TailwindCSS", "WebSocket", "Socket.io", "Node.js", "NestJS", "Redis"]
  }
];
