"use client";

import React from "react";
import { ChartColumn, Flower2, Globe, Monitor, Smartphone, type LucideIcon } from "lucide-react";
import type { Project } from "@/data/portfolioData";

/** What a recruiter scans for first: what it is and what it is built with */
const CARDS: Record<string, { kind: string; icon: LucideIcon; tech: string[] }> = {
  senas: { kind: "Mobile app + web dashboard", icon: Smartphone, tech: ["React Native", "MediaPipe", "LSTM"] },
  blessence: { kind: "Web platform", icon: Globe, tech: ["Python", "Random Forest", "OpenCV"] },
  lakbay: { kind: "Web platform", icon: Globe, tech: ["PHP", "MySQL", "Leaflet.js"] },
  andoks: { kind: "Desktop app", icon: Monitor, tech: ["Java", "JavaFX", "MySQL"] },
  "ai-reviewer": { kind: "Web app", icon: Globe, tech: ["JavaScript", "GPT-OSS-120B", "Vercel"] },
  lazuli: { kind: "Mobile prototype", icon: Smartphone, tech: ["React Native", "Expo", "TypeScript"] },
  spartalytics: { kind: "Web dashboard", icon: ChartColumn, tech: ["Next.js", "TypeScript", "Recharts"] },
  "secret-garden": { kind: "Interactive web", icon: Flower2, tech: ["HTML5 Canvas", "Upstash Redis"] },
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
    {projects.map((p, i) => {
      const card = CARDS[p.id] ?? { kind: p.badge, icon: Globe, tech: p.tags.slice(0, 3) };
      const Icon = card.icon;
      return (
      <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
        <button
          type="button"
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className={`ld ${selected === i ? "is-sel" : ""}`}
          aria-label={`Open ${p.title}. ${card.kind}. Built with ${card.tech.join(", ")}`}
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
          <span className="ld-text">
            <span className="ld-kind text-pink-600"><Icon className="h-3 w-3 shrink-0" aria-hidden />{card.kind}</span>
            <span className="ld-name">{p.title}</span>
            <span className="ld-tech">{card.tech.map((t) => <span key={t}>{t}</span>)}</span>
          </span>
        </button>
      </li>
      );
    })}
  </ul>
);
