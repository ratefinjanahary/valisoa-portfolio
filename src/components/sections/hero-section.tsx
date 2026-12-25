"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { projects } from "@/data/projects"; // adapte ce chemin
import HeroIllustration from "./hero-illustration";

const featured = ["restau-manager", "lumina", "bibli"].flatMap(
  (id) => projects.find((p) => p.id === id) ?? []
);

export default function HeroSection() {
  return (
    <section id="hero" className="flex min-h-svh flex-col bg-background px-6 pt-28 pb-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10"
      >
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <h1 className="text-4xl font-bold leading-none tracking-tight text-foreground sm:text-5xl xl:text-6xl">
              Diary Valisoa
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Développeur créatif, étudiant en L3 informatique à l&apos;ENI Fianarantsoa.
              Je crée des interfaces modernes et performantes.
            </p>
            <Link href="#projects" className={buttonVariants({ size: "lg", className: "h-12 px-12 text-base" })}>
              Voir mes projets
            </Link>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroIllustration />
          </div>
        </div>
      </motion.div>
    </section>
  );
}