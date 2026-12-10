import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "@/src/data/portfolioData";
import { Project } from "@/src/types";
import { useCursor } from "@/src/context/CursorContext";
import { TiltonParallaxItem } from "@/src/components/TiltonParallaxItem";

export type ShowcaseTab =
  | "all"
  | "projects"
  | "experience"
  | "skills";

interface ShowcaseFeedProps {
  activeTab: ShowcaseTab;
  onTabChange: (tab: ShowcaseTab) => void;
}

const TABS: { id: ShowcaseTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "projects", label: "Exploration" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
];

export function ShowcaseFeed({
  activeTab,
  onTabChange,
}: ShowcaseFeedProps) {
  const { setCursorHover } = useCursor();

  const renderProjectItem = (project: Project, index: number) => (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.05,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      <TiltonParallaxItem
        id={`project-item-${project.id}`}
        href={project.link}
        scaleHover={project.id === "hexbuffer" ? 1.02 : 1.04}
      >
        <div className="space-y-3">
          {/* Show image for Hexbuffer */}
          {project.id === "hexbuffer" && project.previewImage && (
            <div className="rounded-xl overflow-hidden border border-border/50 bg-zinc-950">
              <img
                src={project.previewImage}
                alt={project.title}
                className="w-full h-auto block object-cover object-top"
              />
            </div>
          )}

          <div className="space-y-2">
            {/* Title & External Link (Original ProjectsSection Style) */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h3 className="text-lg font-medium text-foreground tracking-tight group inline-flex items-center gap-1.5 transition-colors">
                  <span>{project.title}</span>
                  <ArrowUpRight
                    size={15}
                    className="text-muted-foreground group-hover:text-accent transition-colors"
                  />
                </h3>
                {project.displayUrl && (
                  <span className="text-xs text-muted-foreground font-mono">
                    {project.displayUrl}
                  </span>
                )}
              </div>

              <span className="hidden sm:inline-flex text-xs font-medium text-muted-foreground group-hover:text-foreground items-center gap-1 transition-colors self-start sm:self-auto">
                <span>
                  {project.link.includes("github.com")
                    ? "View repository"
                    : "Visit site"}
                </span>
                <ArrowUpRight size={13} />
              </span>
            </div>

            {/* Tagline */}
            {project.tagline && (
              <p className="text-sm font-medium text-foreground/90 transition-colors">
                {project.tagline}
              </p>
            )}

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl transition-colors">
              {project.description}
            </p>

            {/* Badges & Tags */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-mono text-muted-foreground">
              {project.badges
                ? project.badges.map((badge) => (
                    <span
                      key={badge.label}
                      className="inline-flex items-center rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2 py-0.5 text-[11px]"
                    >
                      {badge.label}
                    </span>
                  ))
                : project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2 py-0.5 text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
            </div>
          </div>
        </div>
      </TiltonParallaxItem>
    </motion.article>
  );

  const renderExperienceSection = () => (
    <section
      id="experience"
      className={
        activeTab === "all"
          ? "pt-8 border-t border-border/50 space-y-5"
          : "space-y-5"
      }
    >
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
          Working Experience
        </h2>
      </div>

      <div className="space-y-2">
        {portfolioData.experiences.map((exp, index) => (
          <motion.article
            key={`${exp.company}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: index * 0.05,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
          >
            <TiltonParallaxItem id={`experience-item-${index}`} scaleHover={1.04}>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-medium text-foreground tracking-tight transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 transition-colors">
                      <span className="font-medium text-foreground/80">
                        {exp.company}
                      </span>
                      {exp.location && (
                        <>
                          <span className="text-muted-foreground/50">•</span>
                          <span className="text-xs font-normal text-muted-foreground">
                            {exp.location}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  <span className="text-xs font-mono text-muted-foreground shrink-0 self-start sm:self-auto pt-0.5 sm:pt-0 transition-colors">
                    {exp.period}
                  </span>
                </div>

                {exp.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl transition-colors">
                    {exp.description}
                  </p>
                )}

                {exp.skills && exp.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 text-xs font-mono text-muted-foreground">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2 py-0.5 text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </TiltonParallaxItem>
          </motion.article>
        ))}
      </div>
    </section>
  );

  return (
    <div className="flex-1 min-w-0 space-y-8">
      {/* Top Bar: Original Segmented Pill Nav */}
      <header className="flex items-center justify-between gap-3 pb-5 border-b border-border/50">
        <nav
          aria-label="Portfolio categories"
          className="flex items-center gap-1 bg-muted/60 p-1 rounded-md border border-border/50 text-[11px] sm:text-xs font-medium overflow-x-auto select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 450, damping: 25 }}
                onClick={() => onTabChange(tab.id)}
                onMouseEnter={() => setCursorHover(true)}
                onMouseLeave={() => setCursorHover(false)}
                className={`rounded-sm px-2.5 sm:px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-background text-accent font-semibold shadow-xs dark:bg-zinc-800"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-zinc-800/60"
                }`}
              >
                {tab.label}
              </motion.button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Area */}
      {(activeTab === "all" || activeTab === "projects") && (
        <div className="space-y-8">
          <section id="projects" className="space-y-5">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                Exploration
              </h2>
            </div>

            <div className="space-y-2">
              {portfolioData.projects.map((project, idx) =>
                renderProjectItem(project, idx)
              )}
            </div>
          </section>

          {activeTab === "all" && renderExperienceSection()}
        </div>
      )}

      {activeTab === "experience" && renderExperienceSection()}

      {activeTab === "skills" && (
        <section className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
              Skills &amp; Stack
            </h2>
          </div>

          <div className="space-y-4">
            {portfolioData.skillGroups.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="rounded-xl border border-border/50 bg-card/40 p-5 space-y-3.5"
              >
                <h3 className="text-base font-medium text-foreground tracking-tight">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5 text-xs font-mono text-muted-foreground">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2.5 py-1 text-[11px]"
                    >
                      <span className="text-foreground/90">{skill.name}</span>
                      {skill.level && (
                        <span className="text-muted-foreground/70">
                          · {skill.level}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
