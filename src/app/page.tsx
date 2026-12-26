"use client";

import React, { useState } from "react";
import { MacMenuBar } from "@/components/Navigation/MacMenuBar";
import { ControlCenterModal } from "@/components/Navigation/ControlCenterModal";
import { HeroStationery } from "@/components/Hero/HeroStationery";
import { HumanAbout } from "@/components/About/HumanAbout";
import { ProjectsScrollStory } from "@/components/Projects/ProjectsScrollStory";
import { AchievementTheater } from "@/components/Achievements/AchievementTheater";
import { CertificateCarousel } from "@/components/Certificates/CertificateCarousel";
import { ContactNumpad } from "@/components/Contact/ContactNumpad";
import { RecruiterResumeView } from "@/components/RecruiterMode/RecruiterResumeView";
import { playUiClick, setSoundEnabled as setGlobalSoundEnabled } from "@/utils/sound";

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
            onScrollDown={() => scrollToSection("projects")}
            onFolderClick={scrollToSection}
          />

          {/* Chapter 2: Warm, Reflective Human About Me */}
          <HumanAbout section="about" />

          {/* Chapter 3: Scroll-Driven Stacking Projects in Shades of Pink (MacBook Windows) */}
          <div className="bg-pink-50/30 border-y border-pink-100/80">
            <ProjectsScrollStory />
          </div>

          {/* Chapter 4: Tech Stack */}
          <HumanAbout section="tech-stack" />

          {/* Chapter 4: Official Certificates Navigable Accordion Deck */}
          <CertificateCarousel />

          {/* Chapter 5: Media & Advocacy Award Theater */}
          <AchievementTheater />

          {/* Chapter 6: 3D Mechanical Numpad Contact Portal */}
          <ContactNumpad />

          {/* Cute Back to Top Pill */}
          <div className="relative z-20 -mt-12 flex justify-center pb-8">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#e0628f]/70 px-5 py-2 text-xs font-semibold text-[#4a1230] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:brightness-105 active:translate-y-px active:brightness-95"
              style={{
                background:
                  "linear-gradient(180deg, #ffc9db 0%, #ff9bbd 48%, #fb7fa9 52%, #ffa8c6 100%)",
                boxShadow:
                  "inset 0 1px 1px rgba(255,255,255,0.9), inset 0 -1px 2px rgba(190,40,100,0.25), 0 8px 16px -6px rgba(244,114,182,0.5)",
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
            &copy; Mica Danah P. Paris &middot; danahparis.inf@gmail.com
          </footer>
        </>
      )}
    </main>
  );
}
