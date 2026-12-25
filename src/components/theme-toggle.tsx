"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const THEMES = ["light", "dark", "system"] as const;

const THEME_LABELS: Record<(typeof THEMES)[number], string> = {
  light: "clair",
  dark: "sombre",
  system: "système",
};

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon-sm"
        className={cn("pointer-events-none opacity-0", className)}
        aria-hidden="true"
        tabIndex={-1}
      >
        <Monitor className="size-4" />
      </Button>
    );
  }

  const currentTheme = THEMES.includes(theme as (typeof THEMES)[number])
    ? (theme as (typeof THEMES)[number])
    : "system";
  const nextTheme = THEMES[(THEMES.indexOf(currentTheme) + 1) % THEMES.length];

  const Icon =
    currentTheme === "light"
      ? Sun
      : currentTheme === "dark"
        ? Moon
        : Monitor;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={cn("text-primary", className)}
      onClick={() => setTheme(nextTheme)}
      aria-label={`Thème ${THEME_LABELS[currentTheme]} — passer en thème ${THEME_LABELS[nextTheme]}`}
      title={`Thème : ${THEME_LABELS[currentTheme]}`}
    >
      <Icon className="size-4" aria-hidden="true" />
    </Button>
  );
}
