"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/components/ui/button";
import HeroDiary from "@/components/ui/hero-diary";

export default function HeroSection() {
  const t = useTranslations("hero");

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
            <h1 className="text-animated-gradient pb-1 text-5xl font-bold leading-none tracking-tight xl:text-6xl">
              Diary Valisoa
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              {t("subtitle")}
            </p>
            <Link href="#projects" className={buttonVariants({ size: "lg", className: "h-12 px-12 text-base" })}>
              {t("cta")}
            </Link>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroDiary />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
