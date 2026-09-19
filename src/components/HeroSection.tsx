import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { Button } from "@/src/components/ui/button";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import { portfolioData } from "@/src/data/portfolioData";
import { useCursor } from "@/src/context/CursorContext";
import { TiltonMagneticButton } from "@/src/components/TiltonMagneticButton";

interface HeroSectionProps {
  activeSection?: string;
  onNavigate?: (destination: "about" | "experience" | "projects" | "contact") => void;
  onNavigateContact?: () => void;
}

export function HeroSection({
  activeSection = "about",
  onNavigate,
  onNavigateContact,
}: HeroSectionProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { setCursorHover } = useCursor();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (destination: "about" | "experience" | "projects" | "contact") => {
    if (onNavigate) {
      onNavigate(destination);
    } else if (destination === "contact" && onNavigateContact) {
      onNavigateContact();
    }
  };

  const renderNavButtons = (isDock = false) => (
    <>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        onClick={() => handleNav("about")}
        onMouseEnter={() => setCursorHover(true)}
        onMouseLeave={() => setCursorHover(false)}
        className={`rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
          isDock
            ? "px-2.5 sm:px-3 py-1.5 shrink-0"
            : "flex-1 sm:flex-initial text-center px-2 sm:px-3 py-1.5"
        } ${
          activeSection === "about"
            ? "bg-background text-accent font-semibold shadow-xs dark:bg-zinc-800"
            : "text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-zinc-800/60"
        }`}
      >
        About
      </motion.button>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        onClick={() => handleNav("projects")}
        onMouseEnter={() => setCursorHover(true)}
        onMouseLeave={() => setCursorHover(false)}
        className={`rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
          isDock
            ? "px-2.5 sm:px-3 py-1.5 shrink-0"
            : "flex-1 sm:flex-initial text-center px-2 sm:px-3 py-1.5"
        } ${
          activeSection === "projects"
            ? "bg-background text-accent font-semibold shadow-xs dark:bg-zinc-800"
            : "text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-zinc-800/60"
        }`}
      >
        Portofolio
      </motion.button>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        onClick={() => handleNav("experience")}
        onMouseEnter={() => setCursorHover(true)}
        onMouseLeave={() => setCursorHover(false)}
        className={`rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
          isDock
            ? "px-2.5 sm:px-3 py-1.5 shrink-0"
            : "flex-1 sm:flex-initial text-center px-2 sm:px-3 py-1.5"
        } ${
          activeSection === "experience"
            ? "bg-background text-accent font-semibold shadow-xs dark:bg-zinc-800"
            : "text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-zinc-800/60"
        }`}
      >
        Experience
      </motion.button>
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 450, damping: 25 }}
        onClick={() => handleNav("contact")}
        onMouseEnter={() => setCursorHover(true)}
        onMouseLeave={() => setCursorHover(false)}
        className={`rounded-sm text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-zinc-800/60 transition-colors cursor-pointer whitespace-nowrap ${
          isDock
            ? "px-2.5 sm:px-3 py-1.5 shrink-0"
            : "flex-1 sm:flex-initial text-center px-2 sm:px-3 py-1.5"
        }`}
      >
        <span className="hidden sm:inline">Get In Touch</span>
        <span className="sm:hidden">Contact</span>
      </motion.button>
    </>
  );

  return (
    <section id="about" className="py-6 sm:py-10 space-y-10">
      {/* Hero Header with Static In-Flow Navigation */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-5 sm:pb-6 border-b border-border/50">
        {/* Mobile top row: ThemeToggle with left space kept empty */}
        <div className="flex sm:hidden items-center justify-between w-full">
          <span />
          <ThemeToggle />
        </div>

        {/* Navigation pill: full-width segmented control on mobile, compact on desktop */}
        <nav
          id="header-nav-menu"
          className="flex items-center justify-between sm:justify-start gap-1 bg-muted/60 p-1 rounded-md border border-border/50 text-[11px] sm:text-xs font-medium w-full sm:w-auto select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {renderNavButtons(false)}
        </nav>

        {/* Desktop ThemeToggle */}
        <div className="hidden sm:block ml-auto shrink-0">
          <ThemeToggle />
        </div>
      </header>

      {/* Floating Animated Navigation Dock on Scroll */}
      <AnimatePresence>
        {isScrolled && (
          <motion.nav
            key="floating-scroll-dock"
            initial={{ opacity: 0, y: 35, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 35, x: "-50%" }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="fixed bottom-4 sm:bottom-6 left-1/2 z-50 flex items-center gap-0.5 sm:gap-1 bg-background/95 dark:bg-zinc-900/95 backdrop-blur-md p-1 rounded-md border border-border/70 shadow-xl shadow-black/10 dark:shadow-black/40 text-[11px] sm:text-xs font-medium max-w-[calc(100vw-1.5rem)] ring-1 ring-black/5 dark:ring-white/10 select-none overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {renderNavButtons(true)}
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="space-y-6"
      >
        {/* Status badge */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {portfolioData.status}
          </span>
        </div>

        {/* Name & Title */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl md:text-3xl tracking-tight text-foreground font-section-title">
            {portfolioData.name}
          </h1>
          <p className="text-base sm:text-lg font-medium text-muted-foreground">
            {portfolioData.role}{" "}
            <span className="text-foreground/40">•</span>{" "}
            <span className="font-mono text-sm text-foreground/80">
              @{portfolioData.handle}
            </span>
          </p>
        </div>

        {/* Bio paragraphs */}
        <div className="space-y-3.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {portfolioData.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Quick Links with Robbie Tilton magnetic hover */}
        <div className="flex flex-wrap items-center gap-3 pt-3">
          <TiltonMagneticButton maxOffset={5} scaleHover={1.05}>
            <Button
              asChild
              variant="outline"
              className="gap-2 border-input hover:border-accent hover:text-accent text-foreground hover:bg-accent/10 rounded-xl"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav("contact");
                }}
              >
                <EnvelopeSimple size={16} />
                Get in touch
              </a>
            </Button>
          </TiltonMagneticButton>

          <TiltonMagneticButton maxOffset={5} scaleHover={1.05}>
            <Button
              asChild
              variant="outline"
              className="gap-2 rounded-xl"
            >
              <a
                href={portfolioData.github}
                target="_blank"
                rel="noreferrer"
              >
                <GithubLogo size={16} weight="regular" />
                <span>GitHub</span>
                <ArrowUpRight size={13} className="text-muted-foreground" />
              </a>
            </Button>
          </TiltonMagneticButton>

          <TiltonMagneticButton maxOffset={5} scaleHover={1.05}>
            <Button
              asChild
              variant="outline"
              className="gap-2 rounded-xl"
            >
              <a
                href={portfolioData.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinLogo size={16} weight="regular" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="text-muted-foreground" />
              </a>
            </Button>
          </TiltonMagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
