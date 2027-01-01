"use client";

import React from "react";
import type { Project } from "@/data/portfolioData";

/** One short line under each laptop */
const ABOUT: Record<string, string> = {
  senas: "Sign language app with AI",
  blessence: "Beauty recommendations",
  lakbay: "Hiking and trail platform",
  andoks: "Java food ordering app",
  "ai-reviewer": "Exam reviewer with AI",
  lazuli: "Smart tumbler app",
  spartalytics: "School analytics dashboard",
  "secret-garden": "Draw and plant a flower",
};

interface Props {
  projects: Project[];
  selected: number | null;
  onSelect: (i: number) => void;
  onOpen: (i: number) => void;
  isTouch: boolean;
  itemRefs: React.RefObject<(HTMLButtonElement | null)[]>;
}

/** Every project on its own laptop: click selects, double-click opens. Touch and keyboard open right away. */
export const LaptopDesktop: React.FC<Props> = ({ projects, selected, onSelect, onOpen, isTouch, itemRefs }) => (
  <ul className="ld-grid">
    {projects.map((p, i) => (
      <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
        <button
          type="button"
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className={`ld ${selected === i ? "is-sel" : ""}`}
          aria-label={`Open ${p.title}: ${ABOUT[p.id] ?? p.subtitle}`}
          // detail is 0 when the click came from the keyboard or a screen reader
          onClick={(e) => (isTouch || e.detail === 0 ? onOpen(i) : onSelect(i))}
          onDoubleClick={() => !isTouch && onOpen(i)}
        >
          <span className="ld-mac" aria-hidden>
            <span className="ld-lid">
              <span className="ld-screen">
                <img src={`/assets/images/posters/screen-${p.id}.webp`} alt="" width={640} height={400} draggable={false} />
              </span>
            </span>
            <span className="ld-base" />
          </span>
          <span className="ld-name">{p.title}</span>
          <span className="ld-about text-slate-500">{ABOUT[p.id] ?? p.subtitle}</span>
        </button>
      </li>
    ))}
  </ul>
);
