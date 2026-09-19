import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { portfolioData } from "@/src/data/portfolioData";
import { TiltonParallaxItem } from "@/src/components/TiltonParallaxItem";

export function ProjectsSection() {
  const projects = portfolioData.projects;

  if (!projects || projects.length === 0) return null;

  return (
    <section id="projects" className="py-12 border-t border-border/50 space-y-6">
      {/* Section Header */}
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl tracking-tight text-foreground font-section-title">
          Portofolio
        </h2>
      </div>

      {/* Projects List */}
      <div className="space-y-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <TiltonParallaxItem
              id={`project-item-${project.id}`}
              href={project.link}
            >
              <div className="space-y-2">
                {/* Title & External Link */}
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
                    <span>{project.link.includes("github.com") ? "View repository" : "Visit site"}</span>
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
                  {project.badges ? (
                    project.badges.map((badge) => (
                      <span
                        key={badge.label}
                        className="inline-flex items-center rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2 py-0.5 text-[11px]"
                      >
                        {badge.label}
                      </span>
                    ))
                  ) : (
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-muted/70 dark:bg-zinc-800/80 px-2 py-0.5 text-[11px]"
                      >
                        {tag}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </TiltonParallaxItem>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
