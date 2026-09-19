/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HeroSection } from "@/src/components/HeroSection";
import { ExperienceSection } from "@/src/components/ExperienceSection";
import { ProjectsSection } from "@/src/components/ProjectsSection";
import { ContactPage } from "@/src/pages/ContactPage";
import { Footer } from "@/src/components/Footer";
import { CursorProvider } from "@/src/context/CursorContext";
import { CustomCursor } from "@/src/components/CustomCursor";

type Page = "about" | "contact";
type NavDestination = "about" | "experience" | "projects" | "contact";

function getPageFromHash(): Page {
  const hash = window.location.hash.toLowerCase();
  if (hash === "#contact" || hash === "#/contact") {
    return "contact";
  }
  return "about";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash);
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash();
      setCurrentPage(page);

      const hash = window.location.hash.toLowerCase();
      if (hash === "#projects") {
        setTimeout(() => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          setActiveSection("projects");
        }, 100);
      } else if (hash === "#experience") {
        setTimeout(() => {
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
          setActiveSection("experience");
        }, 100);
      } else if (page === "about") {
        setActiveSection("about");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Handle active section tracking on scroll
  useEffect(() => {
    if (currentPage !== "about") return;

    const handleScroll = () => {
      const experienceEl = document.getElementById("experience");
      const projectsEl = document.getElementById("projects");

      if (experienceEl) {
        const rect = experienceEl.getBoundingClientRect();
        if (rect.top <= 180) {
          setActiveSection("experience");
          return;
        }
      }

      if (projectsEl) {
        const rect = projectsEl.getBoundingClientRect();
        if (rect.top <= 180) {
          setActiveSection("projects");
          return;
        }
      }

      setActiveSection("about");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  const navigateTo = (destination: NavDestination) => {
    if (destination === "contact") {
      setCurrentPage("contact");
      window.history.replaceState(null, "", "#contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (destination === "experience") {
      if (currentPage !== "about") {
        setCurrentPage("about");
      }
      window.history.replaceState(null, "", "#experience");
      setTimeout(() => {
        const el = document.getElementById("experience");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        setActiveSection("experience");
      }, 50);
    } else if (destination === "projects") {
      if (currentPage !== "about") {
        setCurrentPage("about");
      }
      window.history.replaceState(null, "", "#projects");
      setTimeout(() => {
        const el = document.getElementById("projects");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        setActiveSection("projects");
      }, 50);
    } else {
      // destination === "about"
      if (currentPage !== "about") {
        setCurrentPage("about");
      }
      window.history.replaceState(null, "", "#about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("about");
    }
  };

  return (
    <CursorProvider>
      <CustomCursor />
      <div id="top" className="min-h-screen bg-background text-foreground flex flex-col selection:bg-accent/25 selection:text-accent">
        <main className="flex-1 w-[640px] max-w-full mx-auto px-4 sm:px-6">
          {currentPage === "contact" ? (
            <ContactPage onBack={() => navigateTo("about")} />
          ) : (
            <>
              <HeroSection
                activeSection={activeSection}
                onNavigate={navigateTo}
                onNavigateContact={() => navigateTo("contact")}
              />
              <ProjectsSection />
              <ExperienceSection />
            </>
          )}
        </main>

        <Footer onNavigate={navigateTo} />
      </div>
    </CursorProvider>
  );
}

