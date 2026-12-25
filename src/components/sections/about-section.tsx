"use client";

import SectionWrapper from "../layout/section-wrapper";
import { motion } from "framer-motion";
import { MapPin, GraduationCap } from "lucide-react";

export default function AboutSection() {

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
          Mon <span className="text-primary">Parcours et vision</span>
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
                  Bonjour, je suis <span className="text-primary">Diary Valisoa</span>
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-5 text-base md:text-lg">
                  Actuellement étudiant en <span className="text-primary font-semibold">L3 Informatique </span> Ingénierie Logicielle et Systèmes d'Information (ILSI) à l&apos;ENI Fianarantsoa, je me passionne pour l&apos;architecture logicielle et le développement web moderne.
                </p>
                
                <p className="text-muted-foreground leading-relaxed text-base mb-6">
                  Mon approche combine la rigueur de la modélisation de données avec une sensibilité esthétique poussée pour concevoir des applications fluides, intuitives et scalables.
                </p>
              </div>

              <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-base text-muted-foreground">
                <span className="flex items-center gap-2">
                  <MapPin size={20} /> 
                  Fianarantsoa, Madagascar
                </span>
                <span className="text-primary font-semibold flex items-center gap-2">
                  <GraduationCap size={20} />
                  ENI - Parcours ILSI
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
              &quot;Le code est ma toile, React mon pinceau. J&apos;aime transformer des logiques complexes en interfaces élégantes et vivantes.&quot;
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}