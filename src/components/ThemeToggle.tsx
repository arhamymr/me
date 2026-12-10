import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Tooltip } from "@/src/components/ui/tooltip";

interface ThemeToggleProps {
  tooltipSide?: "top" | "bottom";
  tooltipAlign?: "center" | "start" | "end";
}

export function ThemeToggle({
  tooltipSide = "top",
  tooltipAlign = "center",
}: ThemeToggleProps) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const userPreference = localStorage.getItem("portfolio_theme");
      if (userPreference) {
        return userPreference === "dark";
      }
      // Explicit default is light
      localStorage.removeItem("theme");
      return false;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("portfolio_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("portfolio_theme", "light");
    }
    window.dispatchEvent(new Event("portfolio-theme-sync"));
  }, [isDark]);

  useEffect(() => {
    const handleSync = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    window.addEventListener("portfolio-theme-sync", handleSync);
    return () => window.removeEventListener("portfolio-theme-sync", handleSync);
  }, []);

  return (
    <Tooltip
      content={isDark ? "Switch to light mode" : "Switch to dark mode"}
      side={tooltipSide}
      align={tooltipAlign}
    >
      <motion.button
        id="theme-toggle-btn"
        type="button"
        whileTap={{ scale: 0.93 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        onClick={() => setIsDark((prev) => !prev)}
        aria-label="Toggle theme between Light and Dark"
        className="inline-flex items-center text-[11px] sm:text-xs font-mono px-2 sm:px-2.5 py-1 rounded-md border border-dashed border-border/70 hover:border-border bg-background/80 hover:bg-muted/80 text-muted-foreground transition-all cursor-pointer select-none shrink-0"
      >
        <span className={`transition-colors duration-200 ${!isDark ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
          Light
        </span>
        <span className="mx-1 text-muted-foreground/40 select-none">/</span>
        <span className={`transition-colors duration-200 ${isDark ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"}`}>
          Dark
        </span>
      </motion.button>
    </Tooltip>
  );
}
