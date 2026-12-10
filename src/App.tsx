/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ProfileSidebar } from "@/src/components/ProfileSidebar";
import { ShowcaseFeed, ShowcaseTab } from "@/src/components/ShowcaseFeed";
import { ContactPage } from "@/src/pages/ContactPage";
import { CursorProvider } from "@/src/context/CursorContext";
import { CustomCursor } from "@/src/components/CustomCursor";

type Page = "home" | "contact";

function getPageFromHash(): Page {
  const hash = window.location.hash.toLowerCase();
  if (hash === "#contact" || hash === "#/contact") {
    return "contact";
  }
  return "home";
}

function getTabFromHash(): ShowcaseTab {
  const hash = window.location.hash.toLowerCase();
  if (hash === "#projects") return "projects";
  if (hash === "#experience") return "experience";
  if (hash === "#skills") return "skills";
  return "all";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash);
  const [activeTab, setActiveTab] = useState<ShowcaseTab>(getTabFromHash);

  // Sync persisted theme preference on initial mount
  useEffect(() => {
    const userPreference = localStorage.getItem("portfolio_theme");
    if (userPreference === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash();
      setCurrentPage(page);
      if (page === "home") {
        setActiveTab(getTabFromHash());
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleSelectTab = (tab: ShowcaseTab) => {
    setCurrentPage("home");
    setActiveTab(tab);
    const hash = tab === "all" ? "#top" : `#${tab}`;
    window.history.replaceState(null, "", hash);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openContact = () => {
    setCurrentPage("contact");
    window.history.replaceState(null, "", "#contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeContact = () => {
    setCurrentPage("home");
    window.history.replaceState(null, "", "#top");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <CursorProvider>
      <CustomCursor />
      <div
        id="top"
        className="min-h-screen bg-background text-foreground selection:bg-accent/25 selection:text-accent transition-colors"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-14 xl:gap-16">
            {/* Left Sticky Profile Sidebar */}
            <ProfileSidebar
              onSelectTab={handleSelectTab}
              onNavigateContact={openContact}
            />

            {/* Right Main Content Column */}
            <main className="flex-1 min-w-0 w-full">
              {currentPage === "contact" ? (
                <div className="-mt-10 sm:-mt-16">
                  <ContactPage onBack={closeContact} />
                </div>
              ) : (
                <ShowcaseFeed
                  activeTab={activeTab}
                  onTabChange={handleSelectTab}
                />
              )}
            </main>
          </div>
        </div>
      </div>
    </CursorProvider>
  );
}
