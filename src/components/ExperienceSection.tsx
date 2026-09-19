import React from "react";
import { motion } from "motion/react";
import { portfolioData } from "@/src/data/portfolioData";
import { TiltonParallaxItem } from "@/src/components/TiltonParallaxItem";

export function ExperienceSection() {
  const experiences = portfolioData.experiences;

  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experience" className="py-12 border-t border-border/50 space-y-6">
      {/* Section Header */}
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl tracking-tight text-foreground font-section-title">
          Working Experience
        </h2>
      </div>

      {/* Experience List */}
      <div className="space-y-2">
        {experiences.map((exp, index) => (
          <motion.article
            key={`${exp.company}-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <TiltonParallaxItem id={`experience-item-${index}`}>
              <div className="space-y-2">
                {/* Role, Company & Period */}
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-medium text-foreground tracking-tight transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 transition-colors">
                      <span className="font-medium text-foreground/80">{exp.company}</span>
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

                {/* Description if present */}
                {exp.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl transition-colors">
                    {exp.description}
                  </p>
                )}

                {/* Skills if present */}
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
}
