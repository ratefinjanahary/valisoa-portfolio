"use client";

import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { MdOutlineFileDownload } from "react-icons/md";
import { Monitor, Moon, Settings, Sun, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useSyncExternalStore, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import LocaleSwitcher from "@/components/layout/locale-switcher";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const THEMES = ["light", "dark", "system"] as const;
type ThemeOption = (typeof THEMES)[number];

const THEME_OPTIONS: {
  value: ThemeOption;
  icon: typeof Sun;
}[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const NAV_LINKS = [
  { key: "home", href: "#hero" },
  { key: "about", href: "#about" },
  { key: "stack", href: "#stack" },
  { key: "projects", href: "#projects" },
  { key: "skills", href: "#skills" },
  { key: "contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#hero");
  const { theme, setTheme } = useTheme();
  const t = useTranslations("nav");
  const tTheme = useTranslations("theme");
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const currentTheme: ThemeOption = THEMES.includes(theme as ThemeOption)
    ? (theme as ThemeOption)
    : "system";
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Souligner le lien de la section visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV_LINKS.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // Fermer le menu lors du changement de section (clic sur un lien)
  const closeMenu = () => setIsOpen(false);


  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || isOpen ? "py-4 bg-background/80 backdrop-blur-md shadow-md" : "py-6 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 lg:gap-12">
            <Link href="/" className="text-3xl font-bold text-primary tracking-wide">
              Valisoa
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-5 lg:gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  className="border-b-2 border-transparent py-1 text-sm font-medium transition-colors hover:text-primary aria-[current=location]:border-primary"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <LocaleSwitcher />

            {/* Préférences : thème + CV */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-9 rounded-full"
                    aria-label={t("preferences")}
                  />
                }
              >
                <Settings className="size-5" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 min-w-48">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>{t("appearance")}</DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={mounted ? currentTheme : "system"}
                    onValueChange={(value) => setTheme(value)}
                  >
                    {THEME_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      return (
                        <DropdownMenuRadioItem
                          key={option.value}
                          value={option.value}
                        >
                          <Icon aria-hidden="true" />
                          {tTheme(option.value)}
                        </DropdownMenuRadioItem>
                      );
                    })}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  render={
                    <a
                      href="/diary-valisoa-cv.pdf"
                      download="diary-valisoa-cv.pdf"
                    />
                  }
                >
                  <MdOutlineFileDownload aria-hidden="true" />
                  {t("downloadCv")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="size-9 rounded-full md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X />
              ) : (
                <Menu />
              )}
            </Button>
          </div>
        </div>

        {/* Barre de progression de scroll */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left"
          style={{ scaleX }}
        />
      </nav>

      {/* Mobile Bottom Sheet Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm md:hidden"
            />
            
            {/* Sheet Panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 z-70 bg-background/95 backdrop-blur-2xl border-t border-primary/30 p-8 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] md:hidden"
            >
              {/* Handle */}
              <div className="w-12 h-1.5 bg-muted-foreground/30 rounded-full mx-auto mb-10" />
              
              <ul className="flex flex-col gap-6 items-center">
                {NAV_LINKS.map((link, index) => (
                  <motion.li 
                    key={link.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="w-full text-center"
                  >
                    <Link 
                      href={link.href} 
                      onClick={closeMenu}
                      className="text-lg font-bold hover:text-primary transition-all py-2 block uppercase tracking-widest"
                    >
                      {t(link.key)}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-12 text-center text-sm opacity-50 tracking-widest">
                {t("footerTagline")}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
