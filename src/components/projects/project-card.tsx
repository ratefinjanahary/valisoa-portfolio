"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LuExternalLink, LuX, LuImageOff } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = useTranslations("projects");

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="group relative"
      >
        <GlowCard className="flex flex-col">
          {/* Image de couverture */}
          <div className="h-48 bg-muted relative overflow-hidden">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={index < 3} // Charge prioritairement les 3 premiers projets
                quality={85}
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-muted/50 to-muted flex flex-col items-center justify-center group-hover:scale-105 transition-transform duration-700 relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
                <LuImageOff className="w-8 h-8 mb-3 text-muted-foreground/50 group-hover:text-primary/50 transition-colors duration-500" aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground/50 group-hover:text-muted-foreground transition-colors duration-500">
                  {t("previewUnavailable")}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-card to-transparent opacity-60"></div>
          </div>

          <div className="p-6 grow flex flex-col">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span key={t} className="text-xs px-3.5 py-1.5 rounded-full bg-primary/10 text-primary">
                  {t}
                </span>
              ))}
            </div>
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
            <p className="text-muted-foreground text-sm mb-6 grow">
              {t(`items.${project.id}.description`)}
            </p>
            
            <div className="flex items-center gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("githubLabel", { title: project.title })}
                  className="p-3 rounded-md bg-muted/10 hover:bg-primary/20 hover:text-primary transition-all"
                >
                  <FaGithub size={18} aria-hidden="true" />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("linkLabel", { title: project.title })}
                  className="p-3 rounded-md bg-muted hover:bg-primary/20 hover:text-primary transition-all"
                >
                  <LuExternalLink size={18} aria-hidden="true" />
                </a>
              )}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-auto"
              >
                {t("details")}
              </button>
            </div>
          </div>
        </GlowCard>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-full max-w-5xl sm:max-w-5xl max-h-[90vh] p-0 gap-0 rounded-xl border border-border bg-card overflow-hidden flex flex-col"
        >
          <DialogHeader className="flex-row items-center justify-between gap-4 p-6 border-b border-border">
            <DialogTitle className="text-2xl font-bold text-card-foreground">
              {t("galleryTitle", { title: project.title })}
            </DialogTitle>
            <DialogClose
              aria-label={t("closeGallery")}
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full hover:bg-primary/10 hover:text-primary"
                />
              }
            >
              <LuX size={24} aria-hidden="true" />
            </DialogClose>
          </DialogHeader>

          <div className="overflow-y-auto p-6 grow custom-scrollbar">
            {project.gallery && project.gallery.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.gallery.map((imgSrc, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden bg-muted aspect-video relative group">
                    <Image
                      src={imgSrc}
                      alt={t("screenshotAlt", { title: project.title, index: i + 1 })}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-103"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      quality={80}
                      loading={i < 2 ? "eager" : "lazy"} // Charge rapidement les 2 premières images
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <p className="mb-2">{t("noImages")}</p>
              </div>
            )}
            
            <div className="mt-8 p-6 rounded-2xl bg-muted/40 border border-border">
              <h3 className="text-lg font-semibold mb-2">{t("aboutProject")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t(`items.${project.id}.longDescription`)}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
