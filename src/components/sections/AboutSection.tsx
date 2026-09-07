"use client";

import SectionWrapper from "../layout/SectionWrapper";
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
          className="text-3xl md:text-5xl font-bold tracking-tight text-white"
        >
          Mon <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-secondary to-accent">Parcours et vision</span>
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
            <div className="absolute -inset-1 bg-linear-to-r from-primary via-secondary to-accent rounded-3xl blur-lg opacity-25 group-hover:opacity-40 transition duration-700"></div>
            <div className="relative glass-card rounded-3xl p-8 md:p-10 bg-base-300/40 backdrop-blur-xl border border-white/10 h-full flex flex-col justify-between">

              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 tracking-tight text-white">
                  Bonjour, je suis <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">Valisoa</span>
                </h3>
                
                <p className="text-gray-300 leading-relaxed mb-5 text-base md:text-lg">
                  Actuellement étudiant en <span className="text-accent font-semibold">L3 Informatique</span> (Parcours Génie Logiciel & Bases de Données - GBD) à l'ENI Fianarantsoa, je me passionne pour l'architecture logicielle et le développement web moderne.
                </p>
                
                <p className="text-gray-300 leading-relaxed text-base mb-6">
                  Mon approche combine la rigueur de la modélisation de données avec une sensibilité esthétique poussée pour concevoir des applications fluides, intuitives et scalables.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-base text-gray-400">
                <span className="flex items-center gap-2">
                  <MapPin size={20} /> 
                  Fianarantsoa, Madagascar
                </span>
                <span className="text-accent font-semibold flex items-center gap-2">
                  <GraduationCap size={20} />
                  ENI - Parcours GBD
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
          <div className="p-6 rounded-xl bg-base-300/10 backdrop-blur-md border border-white/10 relative overflow-hidden">
            <p className="text-gray-200 text-sm leading-relaxed font-sans">
              "Le code est ma toile, React mon pinceau. J'aime transformer des logiques complexes en interfaces élégantes et vivantes."
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}