import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/layout/navbar";
import BookLoader from "@/components/ui/book-loader";
import ParticleBackground from "@/components/ui/particle-background";
import SmoothScrollProvider from "@/components/providers/smooth-scroll-provider";
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import TechStackSection from "@/components/sections/tech-stack-section";
import ProjectsSection from "@/components/sections/projects-section";
import SkillsSection from "@/components/sections/skills-section";
import ContactSection from "@/components/sections/contact-section";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <SmoothScrollProvider>
      <BookLoader />
      <main className="relative min-h-screen">
        <Navbar />
        <ParticleBackground />

        <HeroSection />
        <AboutSection />
        <TechStackSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />

        {/* Footer simple */}
        <footer className="py-10 text-center text-sm lowercase opacity-30 tracking-[0.2em]">
          {t("copyright", { year: new Date().getFullYear() })}
        </footer>
      </main>
    </SmoothScrollProvider>
  );
}
