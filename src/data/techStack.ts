import { IconType } from "react-icons";
import { 
  SiNextdotjs, 
  SiReact, 
  SiTypescript, 
  SiPrisma, 
  SiShadcnui, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiExpress, 
  SiPostgresql, 
  SiFramer,
  SiNestjs,
  SiMysql,
  SiGit,
  SiVercel
} from "react-icons/si";
import { RiBearSmileFill } from "react-icons/ri";

export interface TechItem {
  name: string;
  category: "Frontend" | "Backend" | "Database & Outils";
  icon: IconType;
  color: string;
  badgeTag: string;
  description: string;
  isMain?: boolean;
}

export const techStack: TechItem[] = [
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    color: "#FFFFFF",
    badgeTag: "Framework Fullstack",
    description: "App Router, SSR & Server Actions pour des apps rapides.",
    isMain: true,
  },
  {
    name: "React",
    category: "Frontend",
    icon: SiReact,
    color: "#61DAFB",
    badgeTag: "UI Library",
    description: "Conception d'interfaces modulaires et réactives.",
    isMain: true,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: SiTypescript,
    color: "#3178C6",
    badgeTag: "Langage",
    description: "Développement typé pour un code fiable et maintenable.",
    isMain: true,
  },
  {
    name: "TailwindCSS",
    category: "Frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    badgeTag: "Styling",
    description: "Styling utility-first et responsive sur-mesure.",
    isMain: true,
  },
  {
    name: "Framer Motion",
    category: "Frontend",
    icon: SiFramer,
    color: "#E54D2E",
    badgeTag: "Animation",
    description: "Micro-animations fluides et transitions captivantes.",
    isMain: true,
  },
  {
    name: "Shadcn/ui",
    category: "Frontend",
    icon: SiShadcnui,
    color: "#E2E8F0",
    badgeTag: "UI Components",
    description: "Composants accessibles, élégants et réutilisables.",
    isMain: true,
  },
  {
    name: "Zustand",
    category: "Frontend",
    icon: RiBearSmileFill,
    color: "#F7AD19",
    badgeTag: "State Management",
    description: "Gestion d'état global fluide sans boilerplate.",
    isMain: true,
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    color: "#27CA37",
    badgeTag: "Runtime",
    description: "Environnement d'exécution haute performance.",
    isMain: true,
  },
  {
    name: "Express",
    category: "Backend",
    icon: SiExpress,
    color: "#E0E0E0",
    badgeTag: "API REST",
    description: "Serveurs HTTP et architectures API modulaires.",
    isMain: true,
  },
  {
    name: "NestJS",
    category: "Backend",
    icon: SiNestjs,
    color: "#E0234E",
    badgeTag: "Backend Framework",
    description: "Architecture d'entreprise modulaire et scalable.",
    isMain: true,
  },
  {
    name: "Prisma",
    category: "Backend",
    icon: SiPrisma,
    color: "#5A67D8",
    badgeTag: "ORM TS",
    description: "Requêtes de données typées et migrations simplifiées.",
    isMain: true,
  },
  {
    name: "PostgreSQL",
    category: "Database & Outils",
    icon: SiPostgresql,
    color: "#4169E1",
    badgeTag: "Base de données",
    description: "SGBD relationnel robuste et optimisé pour le SQL.",
    isMain: true,
  },
  {
    name: "MySQL",
    category: "Database & Outils",
    icon: SiMysql,
    color: "#00758F",
    badgeTag: "Base de données",
    description: "Gestion et modélisation de données relationnelles.",
    isMain: false,
  },
  {
    name: "Git",
    category: "Database & Outils",
    icon: SiGit,
    color: "#F05032",
    badgeTag: "Versioning",
    description: "Contrôle de version et travail collaboratif.",
    isMain: false,
  },
  {
    name: "Vercel",
    category: "Database & Outils",
    icon: SiVercel,
    color: "#FFFFFF",
    badgeTag: "Hébergement",
    description: "Déploiement continu et infrastructure Cloud.",
    isMain: false,
  },
];
