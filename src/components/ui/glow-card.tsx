"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Couleur primaire avec une opacité réduite (en %)
const primary = (opacity: number) => `color-mix(in oklab, var(--primary) ${opacity}%, transparent)`;

// Cercle diffus centré sur le curseur
const circle = (radius: number, opacity: number) =>
  `radial-gradient(${radius}px circle at var(--x, 50%) var(--y, 50%), ${primary(opacity)}, ${primary(opacity / 2)} 40%, transparent 100%)`;

const layer =
  "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100 motion-reduce:transition-none";

export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  // Écrit directement dans le DOM : aucun re-render React
  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - top}px`);
  }

  return (
    <div onPointerMove={handlePointerMove} className="group/glow relative h-full rounded-2xl bg-border p-px">
      {/* Bordure qui s'éclaire près du curseur */}
      <div aria-hidden="true" className={layer} style={{ background: circle(220, 70) }} />

      <div className={cn("relative h-full overflow-hidden rounded-[inherit] bg-card", className)}>
        {children}
        {/* Halo au-dessus du contenu, image comprise */}
        <div aria-hidden="true" className={cn(layer, "z-10")} style={{ background: circle(180, 22) }} />
      </div>
    </div>
  );
}