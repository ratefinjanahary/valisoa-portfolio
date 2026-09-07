"use client";

import SectionWrapper from "../layout/SectionWrapper";
import { motion } from "framer-motion";
import { LuDatabase, LuLayoutList, LuServer } from "react-icons/lu";
import { techStack } from "@/data/techStack";
import TechBadge from "../ui/TechBadge";
import { Check } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend et UI",
    icon: <LuLayoutList className="text-primary text-xl" />,
    category: "Frontend" as const,
    description: "Architectures SPA/SSR modernes, design systems et interfaces hautement interactives.",
  },
  {
    title: "Backend et Architecture API",
    icon: <LuServer className="text-secondary text-xl" />,
    category: "Backend" as const,
    description: "Conception de serveurs robustes, API REST scalables et intégrations d'ORM.",
  },
  {
    title: "Bases de Données et Outils",
    icon: <LuDatabase className="text-accent text-xl" />,
    category: "Database & Outils" as const,
    description: "Modélisation de données relationnelles, versioning et déploiement cloud.",
  },
];

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white"
        >
          Compétences & <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Technologies</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-400 text-base"
        >
          Voici une vue structurée de mes domaines d'expertise et des technologies que j'exploite au quotidien.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {skillCategories.map((cat, idx) => {
          const catTech = techStack.filter((t) => t.category === cat.category);

          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-8 rounded-xl bg-base-300/25 backdrop-blur-xl border border-white/10 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-base-300 border border-white/10 flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                      {cat.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed mb-6">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {catTech.map((tech) => (
                    <TechBadge
                      key={tech.name}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[14px] text-gray-400">
                <span>{catTech.length} Technologies</span>
                <span className="text-accent flex items-center gap-2">Stack Validée <Check size={18} /></span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
