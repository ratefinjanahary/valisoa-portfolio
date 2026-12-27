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

export type TechCategory = "Frontend" | "Backend" | "Database & Outils";

export interface TechItem {
  id: string;
  name: string;
  category: TechCategory;
  icon: IconType;
  color: string;
  isMain?: boolean;
}

export const techStack: TechItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    color: "#FFFFFF",
    isMain: true,
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    icon: SiReact,
    color: "#61DAFB",
    isMain: true,
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    icon: SiTypescript,
    color: "#3178C6",
    isMain: true,
  },
  {
    id: "tailwindcss",
    name: "TailwindCSS",
    category: "Frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    isMain: true,
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "Frontend",
    icon: SiFramer,
    color: "#E54D2E",
    isMain: true,
  },
  {
    id: "shadcn-ui",
    name: "Shadcn/ui",
    category: "Frontend",
    icon: SiShadcnui,
    color: "#E2E8F0",
    isMain: true,
  },
  {
    id: "zustand",
    name: "Zustand",
    category: "Frontend",
    icon: RiBearSmileFill,
    color: "#F7AD19",
    isMain: true,
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    color: "#27CA37",
    isMain: true,
  },
  {
    id: "express",
    name: "Express",
    category: "Backend",
    icon: SiExpress,
    color: "#E0E0E0",
    isMain: true,
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "Backend",
    icon: SiNestjs,
    color: "#E0234E",
    isMain: true,
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "Backend",
    icon: SiPrisma,
    color: "#5A67D8",
    isMain: true,
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database & Outils",
    icon: SiPostgresql,
    color: "#4169E1",
    isMain: true,
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Database & Outils",
    icon: SiMysql,
    color: "#00758F",
    isMain: false,
  },
  {
    id: "git",
    name: "Git",
    category: "Database & Outils",
    icon: SiGit,
    color: "#F05032",
    isMain: false,
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Database & Outils",
    icon: SiVercel,
    color: "#FFFFFF",
    isMain: false,
  },
];
