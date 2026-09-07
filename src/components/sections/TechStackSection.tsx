"use client";

import { useState } from "react";
import SectionWrapper from "../layout/SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";
import TechBadge from "../ui/TechBadge";
import { techStack } from "@/data/techStack";

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<string>("Tous");

  const categories = ["Tous", "Frontend", "Backend", "Database & Outils"];

  const filteredTech = activeCategory === "Tous"
    ? techStack.filter(t => t.isMain)
    : techStack.filter(t => t.category === activeCategory);

  return (
    <SectionWrapper id="stack">
      {/* En-tête de section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white"
          >
            Ma Stack <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-accent">Technique</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 text-sm md:text-base mt-2 max-w-xl"
          >
            Les technologies et outils que j'utilise au quotidien pour concevoir des applications web complètes, rapides et évolutives.
          </motion.p>
        </div>

        {/* Onglets de filtrage par catégorie */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-1.5 p-2 rounded-md bg-base-300/15 border border-white/10 backdrop-blur-xl self-start md:self-auto"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-md text-xs font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? "bg-accent text-white shadow-lg shadow-accent/25 font-semibold scale-[1.02]"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Grille des cartes technologiques */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredTech.map((tech) => (
            <motion.div
              key={tech.name}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <TechBadge
                name={tech.name}
                icon={tech.icon}
                color={tech.color}
                badgeTag={tech.badgeTag}
                description={tech.description}
                variant="card"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}
