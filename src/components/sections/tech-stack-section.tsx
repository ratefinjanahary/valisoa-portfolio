"use client";

import { useState } from "react";
import SectionWrapper from "../layout/section-wrapper";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import TechBadge from "../ui/tech-badge";
import { techStack, type TechCategory } from "@/data/tech-stack";

type CategoryFilter = "all" | TechCategory;

const CATEGORIES: {
  id: CategoryFilter;
  labelKey: "all" | "frontend" | "backend" | "databaseTools";
}[] = [
  { id: "all", labelKey: "all" },
  { id: "Frontend", labelKey: "frontend" },
  { id: "Backend", labelKey: "backend" },
  { id: "Database & Outils", labelKey: "databaseTools" },
];

export default function TechStackSection() {
  const t = useTranslations("stack");
  const tTech = useTranslations("techStack");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  // « Tous » affiche toute la stack, les technos principales en premier
  const filteredTech = activeCategory === "all"
    ? [...techStack].sort((a, b) => Number(Boolean(b.isMain)) - Number(Boolean(a.isMain)))
    : techStack.filter(t => t.category === activeCategory);

  // Au-delà de 4 cartes, on laisse dépasser un bout de la 5e sur grand écran
  const desktopBasis = filteredTech.length > 4 ? "lg:basis-[23.5%]" : "lg:basis-1/4";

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
            className="text-3xl md:text-4xl font-bold tracking-tight text-foreground"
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
            className="text-muted-foreground text-sm md:text-base mt-2 max-w-xl"
          >
            {t("description")}
          </motion.p>
        </div>

        {/* Onglets de filtrage par catégorie */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-1.5 rounded-md bg-card/15 self-start md:self-auto"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-primary/7 text-primary font-semibold scale-[1.02]"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {t(cat.labelKey)}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Carrousel : la key le remet au début à chaque changement de catégorie */}
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Carousel
          opts={{ align: "start" }}
          plugins={[WheelGesturesPlugin()]}
          aria-label={t("carouselLabel")}
        >
          <CarouselContent className="cursor-grab py-1 active:cursor-grabbing">
            {filteredTech.map((tech) => (
              <CarouselItem
                key={tech.id}
                className={`basis-[85%] sm:basis-[47%] ${desktopBasis}`}
              >
                <TechBadge
                  name={tech.name}
                  icon={tech.icon}
                  color={tech.color}
                  badgeTag={tTech(`items.${tech.id}.badgeTag`)}
                  description={tTech(`items.${tech.id}.description`)}
                  variant="card"
                />
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Masqué quand les deux flèches sont désactivées */}
          <div className="mt-5 flex justify-end gap-2 [&:not(:has(button:enabled))]:hidden">
            <CarouselPrevious className="static translate-y-0 cursor-pointer" />
            <CarouselNext className="static translate-y-0 cursor-pointer" />
          </div>
        </Carousel>
      </motion.div>
    </SectionWrapper>
  );
}
