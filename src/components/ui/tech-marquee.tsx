"use client";

import { techStack } from "@/data/tech-stack";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function TechMarquee() {
  const t = useTranslations("techStack");
  const items = [...techStack, ...techStack];

  return (
    <div className="w-full overflow-hidden py-6 relative select-none">
      {/* Masques en dégradé sur les bords pour un effet épuré */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
      >
        {items.map((tech, index) => {
          const Icon = tech.icon;
          return (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-card/30 border border-border backdrop-blur-md transition-all duration-300 group cursor-default"
            >
              <div 
                className="text-2xl transition-transform duration-300 group-hover:scale-120"
                style={{ 
                  color: tech.color,
                  filter: `drop-shadow(0 0 8px ${tech.color}55)`
                }}
              >
                <Icon />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-foreground group-hover:text-accent transition-colors">
                  {tech.name}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono tracking-wider">
                  {t(`items.${tech.id}.badgeTag`)}
                </span>
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
