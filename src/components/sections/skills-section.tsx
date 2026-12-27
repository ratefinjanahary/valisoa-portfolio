"use client";

import SectionWrapper from "../layout/section-wrapper";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { LuDatabase, LuLayoutList, LuServer } from "react-icons/lu";
import { techStack } from "@/data/tech-stack";
import TechBadge from "../ui/tech-badge";
import { Check } from "lucide-react";

const skillCategories = [
  {
    key: "frontend",
    icon: <LuLayoutList className="text-primary text-xl" />,
    category: "Frontend" as const,
  },
  {
    key: "backend",
    icon: <LuServer className="text-primary text-xl" />,
    category: "Backend" as const,
  },
  {
    key: "database",
    icon: <LuDatabase className="text-primary text-xl" />,
    category: "Database & Outils" as const,
  },
];

export default function SkillsSection() {
  const t = useTranslations("skills");

  return (
    <SectionWrapper id="skills">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-foreground"
        >
          {t.rich("heading", {
            accent: (chunks) => <span className="text-primary">{chunks}</span>,
          })}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-muted-foreground text-base"
        >
          {t("description")}
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {skillCategories.map((cat, idx) => {
          const catTech = techStack.filter((t) => t.category === cat.category);

          return (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-8 rounded-xl bg-card/25 backdrop-blur-xl border border-border flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-muted border border-border flex items-center justify-center">
                    {cat.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {t(`categories.${cat.key}.title`)}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  {t(`categories.${cat.key}.description`)}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {catTech.map((tech) => (
                    <TechBadge
                      key={tech.id}
                      name={tech.name}
                      icon={tech.icon}
                      color={tech.color}
                      variant="compact"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-[14px] text-muted-foreground">
                <span>{t("count", { count: catTech.length })}</span>
                <span className="text-green-500 flex items-center gap-2">
                  {t("validated")} <Check size={18} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
