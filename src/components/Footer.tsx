import React from "react";
import { motion } from "motion/react";
import { ArrowUp } from "@phosphor-icons/react";
import { portfolioData } from "@/src/data/portfolioData";

interface FooterProps {
  onNavigate?: (destination: "about" | "experience" | "projects" | "contact") => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-16 border-t border-border/50 bg-muted/10 pt-10 pb-32 sm:pb-28 transition-colors">
      <div className="w-[640px] max-w-full mx-auto px-4 sm:px-6 flex flex-col gap-8 text-xs text-muted-foreground">
        {/* Content: Name on one side, Navigation + Connect grouped together on the other side */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8 sm:gap-6">
          {/* Flex Element 1: Brand & Profile */}
          <div className="space-y-1.5 max-w-xs">
            {onNavigate ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                onClick={() => onNavigate("about")}
                className="text-foreground hover:opacity-80 transition-opacity cursor-pointer font-section-title text-sm font-semibold text-left"
              >
                {portfolioData.name}
              </motion.button>
            ) : (
              <span className="text-foreground font-section-title text-sm font-semibold">
                {portfolioData.name}
              </span>
            )}
            <p className="text-xs text-muted-foreground leading-relaxed">
              {portfolioData.role}
            </p>
          </div>

          {/* Flex Element 2: Navigation and Connect grouped together */}
          <div className="flex items-start gap-12 sm:gap-16">
            {/* Sub-column: Navigation */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 font-medium">
                Navigation
              </div>
              <ul className="space-y-2">
                <li>
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    onClick={() => onNavigate ? onNavigate("about") : (window.location.hash = "#about")}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    About
                  </motion.button>
                </li>
                <li>
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    onClick={() => onNavigate ? onNavigate("projects") : (window.location.hash = "#projects")}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    Portofolio
                  </motion.button>
                </li>
                <li>
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    onClick={() => onNavigate ? onNavigate("experience") : (window.location.hash = "#experience")}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    Experience
                  </motion.button>
                </li>
                <li>
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    onClick={() => onNavigate ? onNavigate("contact") : (window.location.hash = "#contact")}
                    className="hover:text-accent transition-colors cursor-pointer"
                  >
                    Contact
                  </motion.button>
                </li>
              </ul>
            </div>

            {/* Sub-column: Connect */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 font-medium">
                Connect
              </div>
              <ul className="space-y-2">
                <li>
                  <motion.a
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    href={portfolioData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    GitHub
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    LinkedIn
                  </motion.a>
                </li>
                <li>
                  <motion.a
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    href={`mailto:${portfolioData.email}`}
                    className="hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    Email
                  </motion.a>
                </li>
                <li className="pt-1">
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 450, damping: 25 }}
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-1 hover:text-accent transition-colors cursor-pointer"
                    title="Back to top"
                  >
                    <span>Back to top</span>
                    <ArrowUp size={12} />
                  </motion.button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom separator & copyright */}
        <div className="pt-4 border-t border-border/40 text-[11px] text-muted-foreground/70">
          <span>© {new Date().getFullYear()} {portfolioData.name}</span>
        </div>
      </div>
    </footer>
  );
}
