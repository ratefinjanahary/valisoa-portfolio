"use client";

import SectionWrapper from "../layout/section-wrapper";
import ProjectCard from "../projects/project-card";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function ProjectsSection() {
  const t = useTranslations("projectsSection");

  return (
    <SectionWrapper id="projects" className="bg-card/30">
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            {t.rich("heading", {
              accent: (chunks) => <span className="text-primary">{chunks}</span>,
            })}
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mb-6"></div>
          <p className="text-muted-foreground max-w-2xl text-md">
            {t("description")}
          </p>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
