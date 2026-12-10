import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  GithubLogo,
  LinkedinLogo,
  InstagramLogo,
  EnvelopeSimple,
  ArrowUp,
  ArrowUpRight,
  SpeakerHigh,
  SpeakerSlash,
} from "@phosphor-icons/react";
import { portfolioData } from "@/src/data/portfolioData";
import { ContributionHeatmap } from "@/src/components/ContributionHeatmap";
import { ThemeToggle } from "@/src/components/ThemeToggle";
import { SkeletonImage } from "@/src/components/SkeletonImage";
import { TiltonMagneticButton } from "@/src/components/TiltonMagneticButton";
import { Button } from "@/src/components/ui/button";
import { Tooltip } from "@/src/components/ui/tooltip";
import { useCursor } from "@/src/context/CursorContext";
import {
  isSoundEnabled,
  setSoundEnabled,
  unlockAudio,
} from "@/src/lib/soundEffects";

interface ProfileSidebarProps {
  onSelectTab?: (tab: "projects" | "experience") => void;
  onNavigateContact: () => void;
}

function getJakartaTimeString(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const jakarta = new Date(utc + 7 * 3600000);
    return jakarta.toTimeString().slice(0, 5);
  }
}

export function ProfileSidebar({
  onSelectTab,
  onNavigateContact,
}: ProfileSidebarProps) {
  const { setCursorHover } = useCursor();
  const [timeStr, setTimeStr] = useState<string>(getJakartaTimeString);
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const syncSound = () => setSoundOn(isSoundEnabled());
    window.addEventListener("portfolio-sound-sync", syncSound);
    return () => window.removeEventListener("portfolio-sound-sync", syncSound);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeStr(getJakartaTimeString());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside className="w-full lg:w-[340px] xl:w-[360px] shrink-0 lg:sticky lg:top-8 lg:self-start space-y-6">
      {/* Header Row: Avatar + Name/Handle + Live Time */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <SkeletonImage
            src={portfolioData.avatarUrl}
            alt={portfolioData.name}
            containerClassName="w-10 h-10 rounded-lg border border-dashed border-border/70 shrink-0 bg-muted"
            skeletonAspectClass="w-10 h-10"
            imgClassName="w-10 h-10 object-cover block"
          />
          <div className="min-w-0">
            <h1 className="text-base font-semibold tracking-tight text-foreground truncate leading-tight">
              {portfolioData.name}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5 truncate">
              {portfolioData.role} <span className="text-foreground/40">•</span>{" "}
              <span className="font-mono text-foreground/80">
                @{portfolioData.handle}
              </span>
            </p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-xs font-mono font-medium text-foreground tabular-nums leading-tight">
            {timeStr}
          </div>
          <div className="text-[11px] font-mono text-muted-foreground mt-0.5 tabular-nums">
            {portfolioData.timezoneLabel}
          </div>
        </div>
      </div>

      {/* Status Badge (from original Hero) */}
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {portfolioData.status}
        </span>
      </div>

      <div className="border-t border-dashed border-border/70" />

      {/* Original Bio Paragraphs */}
      <div className="space-y-3.5 text-sm text-muted-foreground leading-relaxed">
        {portfolioData.about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <p>
          Currently at{" "}
          <Tooltip content="View experience">
            <button
              type="button"
              onClick={() => onSelectTab?.("experience")}
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-foreground font-medium hover:text-accent underline decoration-border underline-offset-4 transition-colors cursor-pointer"
            >
              {portfolioData.experiences[0]?.company}
            </button>
          </Tooltip>
          {" · "}
          Open to collaborations at{" "}
          <Tooltip content="Open contact page">
            <button
              type="button"
              onClick={onNavigateContact}
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-foreground font-medium hover:text-accent underline decoration-border underline-offset-4 transition-colors cursor-pointer"
            >
              {portfolioData.email}
            </button>
          </Tooltip>
          .
        </p>
      </div>

      {/* Quick Magnetic Actions + Social Icons */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Tooltip content="Send a message">
            <TiltonMagneticButton maxOffset={5} scaleHover={1.05}>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-1.5 border-dashed border-input hover:border-accent hover:text-accent text-foreground hover:bg-accent/10 rounded-xl"
              >
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateContact();
                  }}
                >
                  <EnvelopeSimple size={15} />
                  Get in touch
                </a>
              </Button>
            </TiltonMagneticButton>
          </Tooltip>

          <Tooltip content="Open GitHub profile">
            <TiltonMagneticButton maxOffset={5} scaleHover={1.05}>
              <Button asChild variant="outline" size="sm" className="gap-1.5 border-dashed rounded-xl">
                <a href={portfolioData.github} target="_blank" rel="noreferrer">
                  <GithubLogo size={15} weight="regular" />
                  <span>GitHub</span>
                  <ArrowUpRight size={12} className="text-muted-foreground" />
                </a>
              </Button>
            </TiltonMagneticButton>
          </Tooltip>
        </div>

        <div className="flex items-center gap-5 pt-0.5">
          <Tooltip content="GitHub">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <GithubLogo size={20} weight="regular" />
            </a>
          </Tooltip>
          <Tooltip content="LinkedIn">
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <LinkedinLogo size={20} weight="regular" />
            </a>
          </Tooltip>
          <Tooltip content="Instagram">
            <a
              href={portfolioData.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-muted-foreground hover:text-accent transition-colors"
            >
              <InstagramLogo size={20} weight="regular" />
            </a>
          </Tooltip>
          <Tooltip content="Get in touch">
            <button
              type="button"
              onClick={onNavigateContact}
              aria-label="Contact"
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              className="text-muted-foreground hover:text-accent transition-colors cursor-pointer"
            >
              <EnvelopeSimple size={20} weight="regular" />
            </button>
          </Tooltip>
        </div>
      </div>

      <div className="border-t border-dashed border-border/70" />

      {/* GitHub Contributions Grid */}
      <ContributionHeatmap username={portfolioData.handle} />

      <div className="border-t border-dashed border-border/70" />

      {/* Sidebar Footer with Original ThemeToggle + Sound Toggle */}
      <div className="flex items-center justify-between text-xs text-muted-foreground pb-2">
        <div className="flex items-center gap-2.5">
          <ThemeToggle tooltipSide="top" tooltipAlign="start" />
          <Tooltip content={soundOn ? "Mute sound effects" : "Enable sound effects"}>
            <motion.button
              type="button"
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => {
                const next = !soundOn;
                setSoundEnabled(next);
                if (next) unlockAudio();
              }}
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
              className="inline-flex items-center justify-center hover:text-accent transition-colors cursor-pointer p-1"
            >
              {soundOn ? <SpeakerHigh size={18} /> : <SpeakerSlash size={18} />}
            </motion.button>
          </Tooltip>
          <Tooltip content="Back to top">
            <motion.button
              type="button"
              whileTap={{ scale: 0.93 }}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              onMouseEnter={() => setCursorHover(true)}
              onMouseLeave={() => setCursorHover(false)}
              aria-label="Back to top"
              className={`inline-flex items-center gap-1 hover:text-accent transition-colors cursor-pointer p-1 ${
                isScrolled ? "text-primary font-bold" : "text-muted-foreground"
              }`}
            >
              <ArrowUp size={18} weight={isScrolled ? "bold" : "regular"} />
            </motion.button>
          </Tooltip>
        </div>
        <span className="font-mono">© 2026</span>
      </div>
    </aside>
  );
}
