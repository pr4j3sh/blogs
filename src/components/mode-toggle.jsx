"use client";

import { MaterialSymbolsDarkModeOutlineRounded } from "../assets/icons/dark-mode";
import { MaterialSymbolsLightModeOutlineRounded } from "../assets/icons/light-mode";
import { useTheme } from "../contexts/theme-context";

export default function ModeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-transparent text-muted transition-all duration-200 hover:border-accent/40 hover:bg-surface hover:text-foreground"
    >
      {/* Previous pr4j3sh/ui class: icon */}
      <span className="text-[1.1rem]" aria-hidden="true">
        {mounted ? (
          isDark ? (
            <MaterialSymbolsLightModeOutlineRounded />
          ) : (
            <MaterialSymbolsDarkModeOutlineRounded />
          )
        ) : (
          <span className="block h-[1em] w-[1em]" />
        )}
      </span>
    </button>
  );
}
