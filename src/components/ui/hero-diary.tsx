"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects"; // adapte ce chemin
import { EASE, Faces, Lines, paperLeft, paperRight, script } from "./diary-parts";

const PAUSE = 1.5; // s de lecture
const FLIP = 0.8; // s

type Art = { caption: string; viewBox: string; sketch: React.ReactNode };

// Une légende et un croquis par id de projet
const art: Record<string, Art> = {
  lumina: {
    caption: "Courbe de ventes",
    viewBox: "48 80 340 166",
    sketch: (
      <>
        <path d="M56 222L110 184L158 196L212 140L262 160L316 108L374 88V238H56Z" className="fill-primary/15" />
        <path d="M56 222L110 184L158 196L212 140L262 160L316 108L374 88" fill="none" className="stroke-primary" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="374" cy="88" r="7" className="fill-background stroke-primary" strokeWidth="4" />
      </>
    ),
  },
  "restau-manager": {
    caption: "Ticket de commande",
    viewBox: "286 166 168 236",
    sketch: (
      <>
        <path d="M290 170H450V398L434 386L418 398L402 386L386 398L370 386L354 398L338 386L322 398L306 386L290 398Z" className="fill-card stroke-border" strokeWidth="3" strokeLinejoin="round" />
        <rect x="310" y="192" width="70" height="10" rx="5" className="fill-foreground" />
        {[228, 256, 284].map((y) => (
          <g key={y}>
            <rect x="310" y={y} width="72" height="8" rx="4" className="fill-muted-foreground/40" />
            <rect x="404" y={y} width="26" height="8" rx="4" className="fill-muted-foreground/70" />
          </g>
        ))}
        <rect x="384" y="338" width="46" height="12" rx="6" className="fill-primary" />
      </>
    ),
  },
  bibli: {
    caption: "Livres sur l’étagère",
    viewBox: "24 270 220 136",
    sketch: (
      <>
        <rect x="40" y="292" width="26" height="108" rx="3" className="fill-primary" />
        <rect x="70" y="312" width="20" height="88" rx="3" className="fill-muted-foreground" />
        <rect x="94" y="280" width="30" height="120" rx="3" className="fill-primary/40" />
        <rect x="128" y="304" width="22" height="96" rx="3" className="fill-primary/60" />
        <rect x="170" y="296" width="24" height="106" rx="3" transform="rotate(-18 170 400)" className="fill-foreground/80" />
        <path d="M28 402H236" className="stroke-foreground" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  "pomodoro-app": {
    caption: "Sessions Pomodoro",
    viewBox: "0 0 200 200",
    sketch: (
      <g fill="none" strokeLinecap="round">
        <circle cx="100" cy="108" r="72" className="stroke-primary/20" strokeWidth="14" />
        <path d="M100 36A72 72 0 1 1 28 108" className="stroke-primary" strokeWidth="14" />
        <path d="M100 68V108L128 124M82 14H118" className="stroke-foreground" strokeWidth="8" />
      </g>
    ),
  },
  "talk-to-talk": {
    caption: "Talkie-walkie en ligne",
    viewBox: "0 0 200 200",
    sketch: (
      <>
        <rect x="66" y="62" width="68" height="128" rx="14" className="fill-primary" />
        <rect x="78" y="30" width="12" height="36" rx="6" className="fill-foreground" />
        <rect x="80" y="80" width="40" height="28" rx="5" className="fill-background" />
        <path d="M82 130H118M82 146H118M82 162H118" className="stroke-background" strokeWidth="6" strokeLinecap="round" />
        <path d="M148 52Q166 74 148 96M166 36Q198 74 166 112" fill="none" className="stroke-primary" strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  "valiha-thesis": {
    caption: "Recherche dans les mémoires",
    viewBox: "0 0 200 200",
    sketch: (
      <>
        <rect x="30" y="20" width="110" height="150" rx="8" className="fill-card stroke-border" strokeWidth="4" />
        <path d="M50 52H120M50 76H112M50 100H90M50 124H80" className="stroke-muted-foreground/60" strokeWidth="7" strokeLinecap="round" />
        <circle cx="126" cy="128" r="36" className="fill-primary/15 stroke-primary" strokeWidth="9" />
        <path d="M153 155L178 180" className="stroke-primary" strokeWidth="12" strokeLinecap="round" />
      </>
    ),
  },
};

type Project = (typeof projects)[number];

function TitlePage({ project }: { project: Project }) {
  return (
    <div className={`${paperLeft} overflow-hidden`}>
      <p className={`${script.className} text-[8cqw] leading-tight text-primary`}>{project.title}</p>
      <p className="text-[max(0.75rem,2.6cqw)] text-muted-foreground">{art[project.id]?.caption}</p>
      <Lines />
    </div>
  );
}

function SketchPage({ project }: { project: Project }) {
  return (
    <div className={`${paperRight} flex items-center justify-center`}>
      <svg viewBox={art[project.id]?.viewBox} className="h-3/5 w-full">
        {art[project.id]?.sketch}
      </svg>
    </div>
  );
}

export default function HeroDiary() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const playing = inView && !reduceMotion;

  const current = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Journal qui feuillette mes projets : ${projects.map((p) => p.title).join(", ")}`}
      className="@container w-full max-w-xl px-1.5 pt-1.5 pb-10"
    >
      <div className="relative aspect-10/7 w-full">
        {/* Couverture et marque-page */}
        <div className="absolute -inset-1.5 rounded-lg bg-primary shadow-2xl" />
        <div className="absolute left-[68%] top-full h-10 w-3 bg-primary [clip-path:polygon(0_0,100%_0,100%_100%,50%_75%,0_100%)]" />

        {/* Pages fixes */}
        <div className="absolute inset-y-0 left-0 w-1/2">
          <TitlePage project={current} />
        </div>
        <div className="absolute inset-y-0 right-0 w-1/2">
          <SketchPage project={next} />
        </div>

        {/* La feuille qui tourne : remontée à chaque tour */}
        <motion.div
          key={index}
          className="absolute inset-y-0 right-0 w-1/2 origin-left"
          style={{ transformStyle: "preserve-3d", transformPerspective: 1600 }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: playing ? -180 : 0 }}
          transition={{ delay: playing ? PAUSE : 0, duration: playing ? FLIP : 0, ease: EASE }}
          onAnimationComplete={() => {
            if (playing) setIndex((i) => (i + 1) % projects.length);
          }}
        >
          <Faces front={<SketchPage project={current} />} back={<TitlePage project={next} />} />
        </motion.div>
      </div>
    </div>
  );
}