"use client";

import { motion } from "framer-motion";
import { IconType } from "react-icons";

interface TechBadgeProps {
  name: string;
  icon?: IconType;
  color?: string;
  badgeTag?: string;
  description?: string;
  variant?: "compact" | "card";
}

export default function TechBadge({
  name,
  icon: Icon,
  color = "#2de2e6",
  badgeTag,
  description,
  variant = "card",
}: TechBadgeProps) {
  if (variant === "compact") {
    return (
      <motion.div
        className="px-3.5 py-2.5 rounded-lg bg-base-300/5 backdrop-blur-md border border-white/10 text-xs font-mono text-white flex items-center gap-2 group"
        style={{
          boxShadow: `0 0 0px transparent`,
        }}
      >
        {Icon ? (
          <Icon
            className="text-base transition-transform group-hover:scale-110"
            style={{ color: color || "currentColor" }}
          />
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        )}
        <span>{name}</span>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative p-5 rounded-xl bg-base-300/20 backdrop-blur-md border border-white/10 hover:border-white/25 transition-all duration-300 group overflow-hidden cursor-default flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-center gap-3.5 mb-3">
          <div
            className="p-2 rounded-lg text-3xl transition-transform duration-300 flex items-center justify-center shrink-0"
            style={{
              color: color,
              boxShadow: `0 0 20px ${color}33`,
            }}
          >
            {Icon ? <Icon /> : <span className="w-2 h-2 rounded-full bg-primary" />}
          </div>
          <div>
            <h4 className="font-bold text-white text-base group-hover:text-accent transition-colors">
              {name}
            </h4>
            {badgeTag && (
              <span 
                className="text-xs tracking-wide py-0.5 rounded-md text-gray-300 inline-block mt-1"
              >
                {badgeTag}
              </span>
            )}
          </div>
        </div>

        {description && (
          <p className="text-xs text-gray-300 leading-relaxed mt-2">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
