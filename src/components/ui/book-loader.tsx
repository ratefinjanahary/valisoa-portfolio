"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pinyon_Script } from "next/font/google";

const script = Pinyon_Script({ subsets: ["latin"], weight: "400" });

const STORAGE_KEY = "intro-seen";
const EXIT = 0.5; // s
const TOTAL = 3; // s, sortie comprise
const EASE = [0.65, 0, 0.35, 1] as const;

// Une page par section du site
const PAGES = ["À propos", "Stack", "Projets", "Compétences", "Contact"];

function Lines() {
  return (
    <div className="mt-4 flex flex-col gap-3">
      {[92, 78, 86, 64, 88, 52].map((w, i) => (
        <span key={i} className="h-px bg-primary/30" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

type LeafProps = {
  delay: number;
  duration: number;
  from: number; // z-index fermé
  to: number; // z-index tourné
  front: React.ReactNode;
  back: React.ReactNode;
};

function Leaf({ delay, duration, from, to, front, back }: LeafProps) {
  return (
    <motion.div
      className="absolute inset-y-0 right-0 w-1/2 origin-left"
      style={{ transformStyle: "preserve-3d", transformPerspective: 1600 }}
      initial={{ rotateY: 0, zIndex: from }}
      animate={{ rotateY: -180, zIndex: to }}
      transition={{
        rotateY: { delay, duration, ease: EASE },
        zIndex: { delay: delay + duration / 2, duration: 0 },
      }}
    >
      <div className="absolute inset-0 backface-hidden">{front}</div>
      <div className="absolute inset-0 backface-hidden transform-[rotateY(180deg)]">
        {back}
      </div>
    </motion.div>
  );
}

const paperRight = "h-full w-full rounded-r-md border border-border bg-card p-4";
const paperLeft = "h-full w-full rounded-l-md border border-border bg-card p-4";

export default function BookLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) !== null;
    } catch {}
    const skip = seen || reduceMotion;

    const root = document.documentElement;
    if (!skip) root.style.overflow = "hidden";
    const timer = setTimeout(finish, skip ? 0 : (TOTAL - EXIT) * 1000);

    return () => {
      clearTimeout(timer);
      root.style.overflow = "";
    };
  }, [visible, reduceMotion, finish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="book-loader"
          data-lenis-prevent
          className="fixed inset-0 z-100 flex items-center justify-center overflow-hidden bg-background [html[data-intro-seen]_&]:hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: EXIT, ease: "easeInOut" }}
        >
          {/* Le livre : zoom à la sortie, comme si on entrait dans la page */}
          <motion.div
            aria-hidden
            className="[--pw:min(42vw,240px)]"
            exit={{ scale: 1.6 }}
            transition={{ duration: EXIT, ease: "easeIn" }}
          >
            <motion.div
              className="relative h-[calc(var(--pw)*1.4)] w-[calc(var(--pw)*2)]"
              initial={{ x: "-25%", y: 16, opacity: 0 }}
              animate={{ x: "0%", y: 0, opacity: 1 }}
              transition={{
                x: { delay: 0.6, duration: 0.7, ease: EASE },
                default: { duration: 0.3 },
              }}
            >
              {/* 4e de couverture + tranche */}
              <div className="absolute -inset-y-1.5 -right-1.5 left-1/2 rounded-r-lg bg-primary shadow-2xl" />

              {/* Marque-page */}
              <div className="absolute left-[68%] top-full h-10 w-3 bg-primary [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />

              {/* Dernière page */}
              <div className="absolute inset-y-0 right-0 w-1/2">
                <div className={`${paperRight} flex flex-col items-center justify-center`}>
                  <span className={`${script.className} text-4xl text-primary`}>Bienvenue</span>
                </div>
              </div>

              {/* Pages qui défilent */}
              {PAGES.map((title, i) => (
                <Leaf
                  key={title}
                  delay={1.1 + i * 0.2}
                  duration={0.6}
                  from={10 - i}
                  to={2 + i}
                  front={
                    <div className={paperRight}>
                      <p className={`${script.className} text-2xl text-primary`}>{title}</p>
                      <Lines />
                      <p className="absolute bottom-2 right-3 text-xs text-muted-foreground">
                        {i + 1}
                      </p>
                    </div>
                  }
                  back={
                    <div className={paperLeft}>
                      <p className={`${script.className} text-xl text-muted-foreground`}>
                        Cher journal,
                      </p>
                      <Lines />
                    </div>
                  }
                />
              ))}

              {/* Couverture */}
              <Leaf
                delay={0.6}
                duration={0.7}
                from={20}
                to={1}
                front={
                  <div className="relative flex h-full w-full flex-col items-center justify-center rounded-r-lg bg-primary text-primary-foreground">
                    <div className="absolute inset-3 rounded-r-md border border-dashed border-primary-foreground/40" />
                    <span className="absolute inset-y-0 left-3 w-px bg-primary-foreground/30" />
                    <span className={`${script.className} text-7xl`}>Diary</span>

                    {/* Fermoir à cadenas, qui cède avant l'ouverture */}
                    <motion.div
                      className="absolute right-0 top-[68%] flex h-7 w-2/5 origin-right items-center rounded-l-full bg-primary-foreground/90 pl-2"
                      initial={{ scaleX: 1, opacity: 1 }}
                      animate={{ scaleX: 0.15, opacity: 0 }}
                      transition={{ delay: 0.35, duration: 0.25, ease: EASE }}
                    >
                      <span className="size-3 rounded-full border-2 border-primary" />
                    </motion.div>
                  </div>
                }
                back={
                  <div className="flex h-full w-full items-center justify-center rounded-l-lg bg-primary p-2">
                    <div className={`${paperLeft} flex flex-col justify-end`}>
                      <p className="text-xs text-muted-foreground">Ce journal appartient à</p>
                      <p className={`${script.className} text-3xl text-foreground`}>
                        Diary Valisoa
                      </p>
                    </div>
                  </div>
                }
              />
            </motion.div>
          </motion.div>

          <button
            type="button"
            autoFocus
            onClick={finish}
            className="absolute bottom-8 right-8 rounded-md border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            Passer
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}