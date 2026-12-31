"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { MacMenuBar } from "@/components/Navigation/MacMenuBar";
import { ControlCenterModal } from "@/components/Navigation/ControlCenterModal";
import { HeroStationery } from "@/components/Hero/HeroStationery";
import { HumanAbout } from "@/components/About/HumanAbout";
import { ProjectsScrollStory } from "@/components/Projects/ProjectsScrollStory";
import { AchievementTheater } from "@/components/Achievements/AchievementTheater";
import { CertificateCarousel } from "@/components/Certificates/CertificateCarousel";
import { WorkExperience } from "@/components/Work/WorkExperience";
import { LazySection } from "@/components/UI/LazySection";
import { FrostFilters } from "@/components/UI/FrostText";
import { playUiClick, setSoundEnabled as setGlobalSoundEnabled } from "@/utils/sound";

/* The 3D keyboard and the One Page View are downloaded only when someone gets to them */
const ContactNumpad = dynamic(() => import("@/components/Contact/ContactNumpad").then((m) => m.ContactNumpad), { ssr: false });
const RecruiterResumeView = dynamic(() =>
  import("@/components/RecruiterMode/RecruiterResumeView").then((m) => m.RecruiterResumeView)
);

export default function Home() {
  const [recruiterMode, setRecruiterMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isControlCenterOpen, setIsControlCenterOpen] = useState<boolean>(false);

  const handleToggleRecruiterMode = () => {
    playUiClick(soundEnabled);
    setRecruiterMode(!recruiterMode);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setGlobalSoundEnabled(next);
    playUiClick(next);
    setSoundEnabled(next);
  };

  const scrollToSection = (sectionId: string) => {
    playUiClick(soundEnabled);
    if (sectionId === "garden") {
      const elem = document.getElementById("projects");
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
        window.dispatchEvent(new CustomEvent("open-project-tab", { detail: "secret-garden" }));
      }
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 relative">
      <FrostFilters />

      {/* Top macOS Menu Bar — Always present to preserve the portfolio shell */}
      <MacMenuBar
        recruiterMode={recruiterMode}
        onToggleRecruiterMode={handleToggleRecruiterMode}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSection={(sec) => {
          if (recruiterMode) setRecruiterMode(false);
          scrollToSection(sec);
        }}
        onToggleControlCenter={() => setIsControlCenterOpen(!isControlCenterOpen)}
      />

      {/* Apple iOS / macOS Glassmorphic Control Center Modal */}
      <ControlCenterModal
        isOpen={isControlCenterOpen}
        onClose={() => setIsControlCenterOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSection={(sec) => {
          if (recruiterMode) setRecruiterMode(false);
          scrollToSection(sec);
        }}
        recruiterMode={recruiterMode}
        onToggleRecruiterMode={handleToggleRecruiterMode}
      />

      {/* View Switcher: Minimalist One Page View vs. Full Interactive Danah OS */}
      {recruiterMode ? (
        <div className="pt-12 sm:pt-14">
          <RecruiterResumeView onExit={handleToggleRecruiterMode} />
        </div>
      ) : (
        <>
          {/* Chapter 1: Hero Section */}
          <HeroStationery
            onScrollDown={() => scrollToSection("work")}
            onFolderClick={scrollToSection}
          />

          {/* Chapter 2: Work Experience */}
          <WorkExperience />

          {/* Chapter 3: Projects (MacBook window) */}
          <div className="bg-pink-50/30 border-y border-pink-100/80">
            <ProjectsScrollStory />
          </div>

          {/* Chapter 4: Warm, Reflective Human About Me */}
          <HumanAbout section="about" />

          {/* Chapter 5: Tech Stack */}
          <HumanAbout section="tech-stack" />

          {/* Chapter 6: Official Certificates Navigable Accordion Deck */}
          <CertificateCarousel />

          {/* Chapter 7: Media & Advocacy Award Theater */}
          <AchievementTheater />

          {/* Chapter 8: 3D Mechanical Numpad Contact Portal */}
          <LazySection id="contact" className="min-h-[760px] lg:min-h-[830px]">
            <ContactNumpad />
          </LazySection>

          {/* Cute Back to Top Pill */}
          <div className="relative z-20 -mt-12 flex justify-center pb-8">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[var(--jelly-border)] px-5 py-2 text-xs font-semibold text-[var(--jelly-ink)] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:brightness-105 active:translate-y-px active:brightness-95"
              style={{
                background:
                  "var(--jelly-bg)",
                boxShadow:
                  "var(--jelly-shadow)",
                textShadow: "0 1px 0 rgba(255,255,255,0.55)",
              }}
            >
              <span className="pointer-events-none absolute inset-x-3 top-[2px] h-[44%] rounded-full bg-gradient-to-b from-white/80 to-white/10" />
              <span className="relative inline-block transition-transform duration-300 group-hover:-translate-y-0.5">&uarr;</span>
              <span className="relative">Back to top</span>
            </button>
          </div>

          {/* Translucent Footer credits */}
          <footer className="w-full bg-white/75 py-6 text-center text-xs font-medium text-slate-600 backdrop-blur-md border-t border-slate-200/50">
            &copy; Mica Danah P. Paris &middot; micadanah21@gmail.com
          </footer>
        </>
      )}
    </main>
  );
}
