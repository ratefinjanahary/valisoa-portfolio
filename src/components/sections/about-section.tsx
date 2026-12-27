"use client";

import SectionWrapper from "../layout/section-wrapper";
import { motion } from "framer-motion";
import { MapPin, GraduationCap } from "lucide-react";
import { useTranslations } from "next-intl";

export default function AboutSection() {
  const t = useTranslations("about");

  return (
    <SectionWrapper id="about">
      {/* En-tête de section */}
      <div className="text-center max-w-2xl mx-auto mb-12">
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
      </div>

      <div className="flex flex-col items-center gap-8">
        {/* Présentation Principale - Centrée */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-3xl flex justify-center"
        >
          <div className="relative group h-full w-full">
            <div className="relative rounded-2xl p-8 md:p-10 bg-card/40 backdrop-blur-xl border h-full flex flex-col justify-between">

              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight text-foreground">
                  {t.rich("greeting", {
                    accent: (chunks) => <span className="text-primary">{chunks}</span>,
                  })}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-5 text-base md:text-lg">
                  {t.rich("p1", {
                    accent: (chunks) => (
                      <span className="text-primary font-semibold">{chunks}</span>
                    ),
                  })}
                </p>
                
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  {t("p2")}
                </p>
              </div>

              <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-base text-muted-foreground">
                <span className="flex items-center gap-2">
                  <MapPin size={20} /> 
                  {t("location")}
                </span>
                <span className="text-primary font-semibold flex items-center gap-2">
                  <GraduationCap size={20} />
                  {t("degree")}
                  </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cartes Atouts & Quote - Centrées */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full max-w-3xl flex flex-col gap-4"
        >
          {/* Citation / Leitmotive */}
          <div className="p-6 rounded-xl bg-muted/10 backdrop-blur-md border border-border relative overflow-hidden">
            <p className="text-foreground/90 text-sm leading-relaxed font-sans">
              {t("quote")}
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
