"use client";

/**
 * AchievementTheater — Clean macOS QuickTime Showcase
 * - 3 Landscape macOS QuickTime windows in a balanced 3-column layout (no overlap)
 * - Second video centered in the middle
 * - Clutter removed: trash can, folders, hello sticker, and 4-star icon removed
 * - Clean subtitle without heavy container box, using smooth keyframe fade animation
 * - Dot pattern removed, ambient pastel blur glow preserved
 * - Zero emojis — uses Lucide SVG icons only.
 */

import { AsciiArt } from "@/components/UI/AsciiArt";
import { FrostHeading } from "@/components/UI/FrostText";
import React, { useState, useRef, useEffect } from "react";
import {
  Trophy,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { playUiClick, getEffectiveVolume, isCursorTutorialEnabled } from "@/utils/sound";

/* ------------------------------------------------------------------ */
/*  Subtle Decorative Accents                                         */
/* ------------------------------------------------------------------ */

// macOS Spinning Beachball / Pinwheel
const SpinningBeachball: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative h-5 w-5 rounded-full overflow-hidden shadow-2xs animate-spin ${className}`} style={{ animationDuration: "3s" }}>
    <div className="absolute inset-0 bg-[conic-gradient(#ff3b30_0deg_60deg,#ff9500_60deg_120deg,#ffcc00_120deg_180deg,#34c759_180deg_240deg,#007aff_240deg_300deg,#af52de_300deg_360deg)]" />
    <div className="absolute inset-0 bg-radial from-transparent to-black/20" />
    <div className="absolute inset-[30%] rounded-full bg-white/40 backdrop-blur-xs" />
  </div>
);

// macOS Window Traffic Lights
const TrafficLights: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-1.5 ${className}`} aria-hidden>
    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] ring-1 ring-black/10" />
  </div>
);

/* ------------------------------------------------------------------ */
/*  Video Item Data (All in Landscape 16:10)                           */
/* ------------------------------------------------------------------ */
interface AwardVideo {
  id: string;
  filename: string;
  videoUrl?: string;
  imageUrl?: string;
  badge: string;
  tagLabel: string;
  tagColor: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  speed: number;
}

const AWARD_VIDEOS: AwardVideo[] = [
  {
    id: "sikaptala2026-entry",
    filename: "sikaptala2026-entry.png",
    imageUrl: "/assets/videos/achievements/SikapTala-presentation.webp",
    badge: "NATIONAL RESEARCH PRESENTATION",
    tagLabel: "SiKAPTala 2026",
    tagColor: "text-pink-300",
    title: "Human-Centered Usability Evaluation of SEÑAS",
    organization: "SiKAPTala 2026: National CS & IT Competition (DLSU-Dasmariñas)",
    year: "May 2026",
    description:
      "Empirical research presentation on real-time computer vision gesture recognition (90.12% accuracy) for Filipino Sign Language education before academic leaders.",
    speed: 0.08,
  },
  {
    id: "advocacy-video",
    filename: "sdg-advocacy.mov",
    videoUrl: "/assets/videos/achievements/sdg_advocacyvideo.mp4",
    badge: "1ST PLACE WINNER // SDG ADVOCACY",
    tagLabel: "1st Place Winner",
    tagColor: "text-amber-300",
    title: "Advocating for Change: SDG in Action!",
    organization: "College of Informatics and Computing Sciences",
    year: "2024",
    description:
      "First-place winning video production created to champion the United Nations Sustainable Development Goals. Blended creative storytelling, video editing, and human impact narrative.",
    speed: -0.05,
  },
  {
    id: "technofair-2026",
    filename: "technofair-2026.jpg",
    imageUrl: "/assets/videos/achievements/technofair2026.jpg",
    badge: "BEST TEAM COLLABORATION // TECHNO FAIR 2026",
    tagLabel: "Techno Fair 2026",
    tagColor: "text-slate-300",
    title: "LAZULI Smart Tumbler Pitch",
    organization: "Techno Fair 2026",
    year: "2026",
    description:
      "Awarded Best Team Collaboration at Techno Fair 2026 for pitching the LAZULI Smart Tumbler, presenting our business model, market validation, and prototype.",
    speed: 0.09,
  },
  {
    id: "lex-2026",
    filename: "lex-2026.jpeg",
    imageUrl: "/assets/videos/achievements/lex2026.jpeg",
    badge: "SOCIAL INNOVATION // SINGAPORE POLYTECHNIC",
    tagLabel: "LEX 2026",
    tagColor: "text-emerald-300",
    title: "Learning Express Programme (LEX 2026)",
    organization: "Singapore Polytechnic & BatStateU",
    year: "Apr 2026",
    description:
      "Created solutions for community-based problems in partnership with Singapore Polytechnic students, interviewing a sugarcane cooperative to understand and address their cooperative management challenges.",
    speed: -0.06,
  },
];

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */
export const AchievementTheater: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [showHoverHint, setShowHoverHint] = useState(false);
  const [tutorialEnabled, setTutorialEnabled] = useState(true);

  useEffect(() => {
    setTutorialEnabled(isCursorTutorialEnabled());
    const onTut = (e: Event) => {
      setTutorialEnabled((e as CustomEvent<{ enabled: boolean }>).detail.enabled);
    };
    const onSound = () => {
      const eff = getEffectiveVolume();
      Object.values(videoRefs.current).forEach((v) => {
        if (!v) return;
        v.volume = eff;
        if (eff === 0) v.muted = true;
      });
    };
    window.addEventListener("portfolio-tutorial-change", onTut);
    window.addEventListener("portfolio-sound-change", onSound);
    return () => {
      window.removeEventListener("portfolio-tutorial-change", onTut);
      window.removeEventListener("portfolio-sound-change", onSound);
    };
  }, []);

  // Show animated cursor hint after 2.5s of inactivity when nothing is hovered
  useEffect(() => {
    if (hoveredId !== null || !tutorialEnabled) {
      setShowHoverHint(false);
      return;
    }
    const timer = setTimeout(() => setShowHoverHint(true), 2500);
    return () => clearTimeout(timer);
  }, [hoveredId, tutorialEnabled]);
  const [mutedStates, setMutedStates] = useState<Record<string, boolean>>({
    "senas-promo": true,
    "advocacy-video": true,
    "self-pitch": true,
  });

  const activeAward = AWARD_VIDEOS.find((v) => v.id === hoveredId) ?? null;

  // Toggle audio on a specific video
  const toggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playUiClick(true);
    setMutedStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Strictly pause all videos when Achievement section is scrolled off-screen to save battery & thermal power
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.isIntersecting;
        setIsInView(inView);
        if (!inView) {
          // Immediately pause all videos when offscreen
          Object.values(videoRefs.current).forEach((v) => {
            if (v && !v.paused) v.pause();
          });
        } else {
          // Resume muted playback only when in view
          Object.values(videoRefs.current).forEach((v) => {
            if (v && v.paused) v.play().catch(() => {});
          });
        }
      },
      { threshold: 0.08 }
    );

    io.observe(section);
    return () => io.disconnect();
  }, []);

  // Parallax Scroll Effect on Floating Elements
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll<HTMLElement>("[data-speed]"));
    let raf = 0;

    const onScroll = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = container.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const d = r.top + r.height / 2 - vh / 2;

      for (const el of elements) {
        const speed = parseFloat(el.dataset.speed || "0");
        el.style.transform = `translate3d(0, ${(-d * speed).toFixed(1)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(onScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    onScroll();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative scroll-mt-12 overflow-hidden bg-[#f8f8f8] pt-4 pb-8 sm:pt-6 sm:pb-10"
    >
      <style>{`
        .aw-pill {
          position: relative; overflow: hidden; display: inline-flex; align-items: center; gap: .45rem;
          border-radius: 9999px; border: 1px solid rgba(161,161,161,.55); padding: .4rem .9rem;
          font-size: 13px; font-weight: 500; color: #3f3f3f; white-space: nowrap;
          background: linear-gradient(180deg, #fff, #f2f2f2);
          box-shadow: inset 0 1px 1px #fff, inset 0 -1px 2px rgba(23,23,23,.07), 0 4px 10px -6px rgba(23,23,23,.3);
        }
        .aw-chip { padding: .24rem .7rem; font-size: 11.5px; }

        /* Floating Mini QuickTime Window */
        .qt-win {
          background: linear-gradient(180deg, rgba(255,255,255,.95), rgba(245,245,245,.88));
          -webkit-backdrop-filter: blur(20px);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,.95);
          box-shadow: 0 0 0 1px rgba(23,23,23,.06), 0 16px 32px -12px rgba(70,70,70,.2);
          transition: transform .35s cubic-bezier(.16,1,.3,1), opacity .25s ease, box-shadow .35s ease;
          will-change: transform;
        }

        .qt-ctl {
          display: flex; align-items: center; justify-content: center; height: 24px; width: 24px;
          border-radius: 9999px; color: #fff; background: rgba(0,0,0,.5);
          -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,.3); transition: background .2s;
        }
        .qt-ctl:hover { background: rgba(0,0,0,.75); }

        /* Smooth Faded Subtitle Animation */
        @keyframes aw-fade {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .aw-fade {
          animation: aw-fade 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Ambient pastel blur blobs (dot pattern removed) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute left-[-4%] top-[15%] h-[340px] w-[340px] rounded-full bg-[var(--blob-4)] opacity-35 blur-3xl" />
        <div className="absolute right-[-6%] top-[25%] h-[380px] w-[380px] rounded-full bg-[var(--blob-1)] opacity-30 blur-3xl" />
        <div className="absolute left-[35%] bottom-[5%] h-[300px] w-[300px] rounded-full bg-[var(--blob-2)] opacity-30 blur-3xl" />
      </div>

      <div ref={containerRef} className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        
        <div className="mb-6 flex items-end justify-between gap-4 pt-8 sm:pt-12">
          <FrostHeading text="Proud" script="Moments" className="pb-2 text-5xl sm:text-7xl" />
          <AsciiArt shape="trophy" className="w-[88px] shrink-0 sm:w-[180px]" />
        </div>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/*  CLEAN 3-COLUMN LANDSCAPE STAGE (NO OVERLAPPING VIDEOS)        */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <div className="relative select-none py-2">
          
          {/* Subtle Kaomojis & Beachball in background */}
          <div
            data-speed="0.1"
            className="pointer-events-none absolute left-[26%] -top-2 hidden sm:block text-slate-400 font-mono text-[11px] tracking-wider"
          >
            ^ ω ^
          </div>
          <div
            data-speed="-0.08"
            className="pointer-events-none absolute right-[26%] -top-2 hidden sm:block text-slate-400 font-mono text-[11px] tracking-wider"
          >
            ¯\_(ツ)_/¯
          </div>

          {/* 4 Balanced Landscape Windows — Perfectly Spaced */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center max-w-6xl mx-auto">
            {/* Animated Cursor Hint positioned directly over the windows */}
            <div
              className={`pointer-events-none hidden lg:flex flex-col items-start absolute right-[24%] -bottom-5 z-40 transition-all duration-300 ${
                showHoverHint && hoveredId === null
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-1"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 -mb-1 -ml-1.5 drop-shadow-md animate-bounce"
                aria-hidden
              >
                <path
                  d="M4 2l16 9.5-7 2.2-3.5 6.8L4 2z"
                  fill="#0d0d0d"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="rounded-2xl bg-[#0d0d0d]/95 px-3 py-1.5 text-left shadow-xl ring-1 ring-white/15 backdrop-blur-md">
                <div className="text-[10px] font-semibold text-pink-400">Mica</div>
                <div className="text-[11px] font-medium text-white leading-snug">
                  Hover to see more details!
                </div>
              </div>
            </div>
            {AWARD_VIDEOS.map((v, idx) => {
              const isHovered = hoveredId === v.id;
              const isOtherHovered = hoveredId !== null && !isHovered;

              const tiltClass = idx % 2 === 0 ? "md:-rotate-1" : "md:rotate-1";

              return (
                <div
                  key={v.id}
                  data-speed={v.speed}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(hover: hover)").matches) return;
                    playUiClick(true);
                    setHoveredId(v.id);
                    if (v.videoUrl) {
                      const vid = videoRefs.current[v.id];
                      vid?.play().catch(() => {});
                    }
                  }}
                  onMouseLeave={() => {
                    if (!window.matchMedia("(hover: hover)").matches) return;
                    setHoveredId(null);
                    if (v.videoUrl) {
                      const vid = videoRefs.current[v.id];
                      if (vid) {
                        vid.pause();
                        vid.currentTime = 19;
                      }
                    }
                  }}
                  onClick={() => {
                    playUiClick(true);
                    if (hoveredId === v.id) {
                      setHoveredId(null);
                      if (v.videoUrl) {
                        const vid = videoRefs.current[v.id];
                        if (vid) {
                          vid.pause();
                          vid.currentTime = 19;
                        }
                      }
                    } else {
                      setHoveredId(v.id);
                      if (v.videoUrl) {
                        const vid = videoRefs.current[v.id];
                        vid?.play().catch(() => {});
                      }
                    }
                  }}
                  className={`relative w-full max-w-[320px] mx-auto cursor-pointer ${
                    isHovered ? "z-30" : isOtherHovered ? "z-10" : "z-20"
                  }`}
                >
                  <div
                    className={`qt-win rounded-xl overflow-hidden transition-all duration-300 ${tiltClass} ${
                      isHovered
                        ? "scale-[1.03] md:scale-135 shadow-2xl ring-2 ring-pink-400 md:rotate-0"
                        : isOtherHovered
                        ? "opacity-55 blur-[0.4px] scale-95"
                        : "hover:scale-105 hover:md:rotate-0"
                    }`}
                  >
                  {/* macOS Window Header */}
                  <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100/90 border-b border-slate-200/60">
                    <TrafficLights />
                    <span className="text-[9.5px] font-mono text-slate-500 truncate">
                      {v.filename}
                    </span>
                    <span className="text-[10px] text-slate-400">×</span>
                  </div>

                  {/* Media Canvas (16:10 Landscape) */}
                  <div className="relative aspect-[16/10] bg-slate-950 overflow-hidden group">
                    {v.videoUrl ? (
                      <>
                        <video
                          ref={(el) => {
                            videoRefs.current[v.id] = el;
                          }}
                          src={v.videoUrl}
                          poster="/assets/images/posters/sdg_advocacyvideo.jpg"
                          preload="none"
                          loop
                          muted={mutedStates[v.id]}
                          playsInline
                          onLoadedMetadata={(e) => {
                            if (hoveredId !== v.id) {
                              e.currentTarget.currentTime = 19;
                            }
                          }}
                          className="w-full h-full object-cover"
                        />

                        {/* Mute Button */}
                        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={(e) => toggleMute(v.id, e)}
                            className="qt-ctl"
                            title={mutedStates[v.id] ? "Unmute" : "Mute"}
                          >
                            {mutedStates[v.id] ? (
                              <VolumeX className="w-3 h-3" />
                            ) : (
                              <Volume2 className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </>
                    ) : v.imageUrl ? (
                      <img
                        src={v.imageUrl}
                        loading="lazy"
                        alt={v.title}
                        className="w-full h-full object-cover"
                      />
                    ) : null}

                    {/* Accolade Tag */}
                    <div className="absolute top-2 left-2 pointer-events-none">
                      <span className={`px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md ${v.tagColor} text-[8.5px] font-bold`}>
                        {v.tagLabel}
                      </span>
                    </div>
                  </div>

                  {/* Window Bottom Bar */}
                  <div className="p-1.5 text-center bg-white/95 border-t border-slate-100">
                    <div className="text-[10px] font-mono font-semibold text-slate-700 truncate">
                      {v.filename}
                    </div>
                  </div>
                  </div>

                  {/* Mobile-only inline description directly under the tapped card */}
                  {isHovered && (
                    <div className="lg:hidden mt-3 aw-fade space-y-1 text-center px-1">
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-pink-100/90 text-pink-700 text-[10px] font-mono font-bold">
                          <Trophy className="w-3 h-3 text-pink-600" />
                          <span>{v.badge}</span>
                        </span>
                        <span className="text-xs font-semibold text-slate-800">
                          {v.title}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          ({v.year})
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {v.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* ══════════════════════════════════════════════════════════════ */}
        {/*  CLEAN FADED SUBTITLE (NO HEAVY CONTAINER BOX)                */}
        {/* ══════════════════════════════════════════════════════════════ */}
        <div className="hidden lg:flex mt-5 min-h-[46px] items-center justify-center text-center px-4">
          {activeAward ? (
            /* Active Accolade Details with Soft Keyframe Fade */
            <div key={activeAward.id} className="aw-fade space-y-1 max-w-2xl mx-auto">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-100/90 text-pink-700 text-[10px] font-mono font-bold">
                  <Trophy className="w-3 h-3 text-pink-600" />
                  <span>{activeAward.badge}</span>
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {activeAward.title}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  ({activeAward.year})
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
                {activeAward.description}
              </p>
            </div>
          ) : (
            /* Default Idle Subtitle (Centered & Natural) */
            <div key="idle" className="aw-fade flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-pink-400 shrink-0" />
              <span>Hover over any card to read the story behind it.</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
