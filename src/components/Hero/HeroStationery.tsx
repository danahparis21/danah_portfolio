"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { NoisyText } from "@/components/UI/FrostText";
import { motion, useReducedMotion } from "framer-motion";
import { Pixelify_Sans } from "next/font/google";
import { FileDown, ArrowDown, MapPin } from "lucide-react";
import { LinkedinIcon } from "@/components/UI/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Stars } from "@/components/UI/Stars";
import { playUiClick } from "@/utils/sound";
import { useAccent } from "@/utils/accent";
import { BootSplash, useBootIntro } from "./BootSplash";
import { GLOW_BOOT, GlowSubject } from "./GlowSubject";

/* Pixel display font for the name, role and statement */
const pixel = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

interface HeroStationeryProps {
  /** Set to false while a loader overlay sits on top; the boot sequence starts when it becomes true. */
  ready?: boolean;
  onResumeClick?: () => void;
  onScrollDown?: () => void;
  /** Called with the folder id when a folder is clicked. Falls back to scrolling to #id. */
  onFolderClick?: (id: string) => void;
}

/* Folders scattered around the flower (positions are inside the flower's half of the desktop) */
const FOLDERS = [
  { id: "work", label: "Work Experience", pos: "left-[2%] top-[13%]", rot: "-rotate-6" },
  { id: "projects", label: "Projects", pos: "left-[42%] top-[3%]", rot: "rotate-3" },
  { id: "about", label: "About Me", pos: "right-[0%] top-[14%]", rot: "rotate-6" },
  { id: "tech-stack", label: "Tech Stack", pos: "left-[-4%] top-[42%]", rot: "-rotate-3" },
  { id: "certificates", label: "Certificates", pos: "right-[-2%] top-[44%]", rot: "-rotate-6" },
  { id: "achievements", label: "Achievements", pos: "left-[5%] bottom-[13%]", rot: "rotate-6" },
  { id: "garden", label: "Secret Garden", pos: "left-[37%] bottom-[2%]", rot: "-rotate-3" },
  { id: "contact", label: "Contact", pos: "right-[4%] bottom-[14%]", rot: "rotate-3" },
] as const;

/* Social links */
const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mica-danah-paris-374a10289/",
    Icon: LinkedinIcon,
  },
];

/* Entrance order (seconds after the flower lands) */
const T = {
  hud: 0,
  name: 0.05,
  role: 0.45,
  location: 0.9,
  buttons: 1.05,
  folders: 1.5,
};
/* Collaborator cursors */
const CURSOR_COLOR = "var(--cursor)"; // one color for every cursor, box and tag
const CURSOR_NAMES = ["Mica", "Danah", "Paris", "Pixel", "Bot", "AI"];
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ------------------------------------------------------------------ */
/*  macOS-style folder (colours come from the accent theme)            */
/* ------------------------------------------------------------------ */

const FolderIcon: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 120 94"
      className="w-full overflow-visible"
      aria-hidden
    >
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--folder-b1)" />
          <stop offset="1" stopColor="var(--folder-b2)" />
        </linearGradient>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--folder-f1)" />
          <stop offset=".46" stopColor="var(--folder-f2)" />
          <stop offset=".52" stopColor="var(--folder-shine)" />
          <stop offset="1" stopColor="var(--folder-f1)" />
        </linearGradient>
      </defs>
      <path
        d="M6 0H38C46 0 48 8 56 8H108A12 12 0 0 1 120 20V82A12 12 0 0 1 108 94H12A12 12 0 0 1 0 82V6A6 6 0 0 1 6 0Z"
        fill={`url(#${uid}b)`}
      />
      <g className="transition-transform duration-300 group-hover:-translate-y-[6px] group-focus-visible:-translate-y-[6px]">
        <rect x="7" y="14" width="106" height="50" rx="7" fill="#ffffff" />
      </g>
      <path
        d="M0 28A12 12 0 0 1 12 16H108A12 12 0 0 1 120 28V82A12 12 0 0 1 108 94H12A12 12 0 0 1 0 82Z"
        fill={`url(#${uid}f)`}
      />
    </svg>
  );
};

/* Draggable folder with macOS blue selection highlight on hover */
const DraggableFolder: React.FC<{
  label: string;
  rot: string;
  onOpen: () => void;
  size?: "sm" | "md";
  draggable?: boolean;
}> = ({ label, rot, onOpen, size = "md", draggable = true }) => {
  const isDragging = useRef(false);
  const isSm = size === "sm";

  return (
    <motion.div
      drag={draggable}
      dragMomentum={false}
      onDragStart={() => {
        isDragging.current = true;
      }}
      onDragEnd={() => {
        setTimeout(() => {
          isDragging.current = false;
        }, 120);
      }}
      whileDrag={draggable ? { scale: 1.15, cursor: "grabbing", zIndex: 60 } : undefined}
      className={
        draggable
          ? "cursor-grab active:cursor-grabbing select-none"
          : "cursor-pointer select-none"
      }
    >
      <button
        type="button"
        onClick={() => {
          if (!isDragging.current) {
            onOpen();
          }
        }}
        aria-label={`Open ${label}`}
        ref={(el) => {
          // inline !important beats any global / dark-mode rule, including ones using !important
          [el, el?.parentElement].forEach((node) => {
            node?.style.setProperty("background", "transparent", "important");
            node?.style.setProperty("border", "0", "important");
            node?.style.setProperty("box-shadow", "none", "important");
            node?.style.setProperty("backdrop-filter", "none", "important");
          });
        }}
        className={`group flex flex-col items-center outline-none ${isSm ? "w-20 gap-1" : "w-28 gap-1.5"
          }`}
      >
        <span
          className={`block origin-bottom transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:scale-[1.22] group-focus-visible:rotate-0 group-focus-visible:scale-[1.22] ${isSm ? "w-[48px]" : "w-[78px]"
            } ${rot}`}
        >
          <FolderIcon />
        </span>
        <span
          className={`mt-0.5 whitespace-nowrap rounded-md text-center font-medium leading-tight text-slate-700 bg-white/85 backdrop-blur-sm border border-slate-200/60 shadow-2xs transition-colors duration-150 group-hover:bg-[#0b0b0c] group-hover:text-white group-hover:border-[#0b0b0c] ${isSm ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[12px]"
            }`}
        >
          {label}
        </span>
      </button>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Boot-sequence helpers: multiplayer-cursor "timelapse" build        */
/* ------------------------------------------------------------------ */


type Vec = [number, number];
const SCRAMBLE = "01#%&$<>/|+*=_";

/** Figma / Canva style multiplayer cursor with a name tag */
const Cursor: React.FC<{ color: string; name: string }> = ({ color, name }) => (
  <span aria-hidden className="pointer-events-none absolute left-0 top-0 z-40 block">
    <svg
      width="20"
      height="24"
      viewBox="0 0 20 24"
      className="block drop-shadow-[0_2px_3px_rgba(23,23,23,0.28)]"
    >
      <path
        d="M2 1.5v18.2l4.7-4.4 3.3 7.4 3.3-1.5-3.2-7.2h6.6L2 1.5Z"
        style={{ fill: color }}
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
    <span
      className="absolute left-4 top-5 whitespace-nowrap rounded-full px-2 py-[2px] text-[10px] font-semibold leading-tight text-white shadow-sm"
      style={{ background: color }}
    >
      {name}
    </span>
  </span>
);

/**
 * A collaborator "builds" this element: a cursor flies in, grabs the bottom-right
 * handle of a selection box and drags it open while the element is revealed
 * behind it (like a Canva / Figma timelapse). Then the box and cursor leave.
 */
const BuildBlock: React.FC<{
  play: boolean;
  delay?: number;
  color: string;
  name: string;
  from?: Vec;
  to?: Vec;
  blur?: number;
  className?: string;
  children: React.ReactNode;
}> = ({
  play,
  delay = 0,
  color,
  name,
  from = [-240, -160],
  to = [200, 160],
  blur = 0,
  className = "",
  children,
}) => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState<{ w: number; h: number } | null>(null);

    useEffect(() => {
      if (!play || reduce || !ref.current) return;
      setSize({ w: ref.current.offsetWidth, h: ref.current.offsetHeight });
    }, [play, reduce]);

    if (reduce) return <div className={`w-fit ${className}`}>{children}</div>;

    const GROW_AT = 0.45; // cursor arrives, then starts dragging
    const GROW = 0.7;
    const TOTAL = 1.65;
    const W = size?.w ?? 0;
    // generous insets so shadows and blurred ghosts are never cut by the reveal mask
    const hidden = `inset(-90px ${W}px -90px -90px)`;
    const shown = "inset(-90px -90px -90px -90px)";

    return (
      <div ref={ref} className={`relative w-fit ${className}`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={
            size
              ? {
                opacity: 1,
                clipPath: [hidden, shown],
                ...(blur ? { filter: [`blur(${blur}px)`, "blur(0px)"] } : {}),
              }
              : undefined
          }
          transition={{
            delay: delay + GROW_AT,
            duration: GROW,
            ease: EASE,
            opacity: { delay: delay + GROW_AT, duration: 0.01 },
          }}
        >
          {children}
        </motion.div>

        {size && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute -left-1.5 -top-1.5 z-30"
            style={{
              height: size.h + 12,
              border: `1.5px solid ${color}`,
              background: `color-mix(in srgb, ${color} 7%, transparent)`,
            }}
            initial={{ opacity: 0, width: 14 }}
            animate={{ opacity: [0, 1, 1, 0], width: size.w + 12 }}
            transition={{
              opacity: { delay, duration: TOTAL, times: [0, 0.1, 0.82, 1] },
              width: { delay: delay + GROW_AT, duration: GROW, ease: EASE },
            }}
          >
            {/* corner handles */}
            {["-left-[4.5px] -top-[4.5px]", "-right-[4.5px] -top-[4.5px]", "-left-[4.5px] -bottom-[4.5px]", "-right-[4.5px] -bottom-[4.5px]"].map((p) => (
              <span
                key={p}
                className={`absolute h-[7px] w-[7px] bg-white ${p}`}
                style={{ border: `1.5px solid ${color}` }}
              />
            ))}

            {/* live size tag */}
            {size.w > 90 && (
              <span
                className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded px-1.5 py-px font-mono text-[9px] font-semibold text-white"
                style={{ background: color }}
              >
                {Math.round(size.w)} × {Math.round(size.h)}
              </span>
            )}

            {/* the collaborator's cursor rides the bottom-right handle */}
            <motion.span
              className="absolute -bottom-[3px] -right-[3px] block h-0 w-0"
              initial={{ x: from[0], y: from[1], opacity: 0 }}
              animate={{
                x: [from[0], 0, 0, to[0]],
                y: [from[1], 0, 0, to[1]],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                delay,
                duration: TOTAL,
                times: [0, 0.28, 0.72, 1],
                ease: "easeInOut",
                opacity: { delay, duration: TOTAL, times: [0, 0.08, 0.82, 1] },
              }}
            >
              <Cursor color={color} name={name} />
            </motion.span>
          </motion.span>
        )}
      </div>
    );
  };

/** A cursor grabs the element somewhere off screen and drops it into place. */
const DropIn: React.FC<{
  play: boolean;
  delay?: number;
  color: string;
  name: string;
  from?: Vec;
  showCursor?: boolean;
  children: React.ReactNode;
}> = ({ play, delay = 0, color, name, from = [120, -160], showCursor = true, children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="relative"
      initial={reduce ? false : { x: from[0], y: from[1], opacity: 0, scale: 0.7 }}
      animate={play || reduce ? { x: 0, y: 0, opacity: 1, scale: 1 } : undefined}
      transition={{
        delay,
        duration: 0.9,
        ease: EASE,
        opacity: { delay, duration: 0.2 },
      }}
    >
      {children}
      {showCursor && !reduce && play && (
        <motion.span
          className="pointer-events-none absolute left-[68%] top-[14%] z-40 block h-0 w-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 0, 40], y: [0, 0, 0, -34] }}
          transition={{ delay, duration: 1.5, times: [0, 0.1, 0.68, 1] }}
        >
          <Cursor color={color} name={name} />
        </motion.span>
      )}
    </motion.div>
  );
};

/** Pixel-font text that decodes from random glyphs (used for the subtitle only). */
const DecodeText: React.FC<{
  text: string;
  play: boolean;
  delay?: number;
  color: string;
  className?: string;
}> = ({ text, play, delay = 0, color, className }) => {
  const reduce = useReducedMotion();
  const [elapsed, setElapsed] = useState(-1);

  useEffect(() => {
    if (!play || reduce) return;
    const t0 = performance.now();
    const total = (delay + text.length * 0.02 + 0.5) * 1000 + 100;
    const id = setInterval(() => {
      const e = performance.now() - t0;
      setElapsed(e);
      if (e > total) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [play, reduce, delay, text.length]);

  const words = useMemo(() => {
    let i = 0;
    return text.split(" ").map((w) => Array.from(w).map((ch) => ({ ch, i: i++ })));
  }, [text]);

  const shown = (ch: string, i: number) => {
    if (reduce) return ch;
    const settleAt = (delay + i * 0.02) * 1000;
    if (elapsed >= settleAt) return ch;
    return SCRAMBLE[(i * 7 + ((elapsed / 45) | 0) * 13 + 99) % SCRAMBLE.length];
  };

  return (
    <span className={className} style={{ color }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wi) => (
          <React.Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {word.map(({ ch, i }) => (
                <span key={i} className="relative inline-block">
                  <span className="invisible">{ch}</span>
                  <span className="absolute left-0 top-0">{shown(ch, i)}</span>
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
};

/** Simple flicker-in for small HUD text. */
const SwarmBlock: React.FC<{
  play: boolean;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}> = ({ play, delay = 0, className = "", children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x: -20 }}
      animate={
        play || reduce
          ? { opacity: [0, 1, 0.25, 1, 0.55, 1], x: [-20, 8, -5, 2, 0, 0] }
          : undefined
      }
      transition={{ delay, duration: reduce ? 0 : 0.7, times: [0, 0.2, 0.4, 0.6, 0.8, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Hero Section                                                 */
/* ------------------------------------------------------------------ */

export const HeroStationery: React.FC<HeroStationeryProps> = ({
  ready = true,
  onResumeClick,
  onScrollDown,
  onFolderClick,
}) => {
  const reduce = useReducedMotion();
  /* Default theme: the blue butterfly. Pink Mode: the star lily. */
  const lily = useAccent() === "pink";
  const rootRef = useRef<HTMLElement>(null);
  const angleRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  /* Boot starts once the hero is on screen AND the loader (if any) is done */
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [drawn, setDrawn] = useState(false);
  const onReady = useCallback(() => setDrawn(true), []);
  const { phase, progress, skip } = useBootIntro(ready && drawn, GLOW_BOOT.load, GLOW_BOOT.move);
  const play = phase === "done" && inView;


  /* Blinking pink caret appears after the name has been built */
  const [cursor, setCursor] = useState(false);
  useEffect(() => {
    if (!play) return;
    const t = setTimeout(() => setCursor(true), reduce ? 0 : (T.name + 1.3) * 1000);
    return () => clearTimeout(t);
  }, [play, reduce]);

  const role: string = PORTFOLIO_DATA.profile.tagline ?? "";

  const openFolder = (id: string) => {
    playUiClick(true);
    if (onFolderClick) return onFolderClick(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" ref={rootRef} className="relative overflow-hidden bg-[#f8f8f8]">
      <style>{`
        @keyframes hs-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .hs-float {
          animation: hs-float 6s ease-in-out infinite;
        }
        @keyframes hs-cursor {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hs-cursor {
          animation: hs-cursor 1s steps(1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hs-float, .hs-cursor { animation: none; }
        }
      `}</style>

      <BootSplash phase={phase} progress={progress} fontClass={pixel.className} onSkip={skip} />

      <Stars comet />

      {/* Faint ambient grid + soft blush glow behind the flower */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 72% 52%, var(--glow), transparent 46%), radial-gradient(rgba(23,23,23,0.12) 1.2px, transparent 1.3px)",
          backgroundSize: "100% 100%, 36px 36px",
          WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, #000 82%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 md:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-x-4 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-8">
          {/* Left Column: name > role > statement > location > actions */}
          <div className="relative z-10 flex min-w-0 flex-col items-center text-center md:block md:text-left">
            {/* 1. Name: plain black bold sans */}
            <BuildBlock
              play={play}
              delay={T.name}
              color={CURSOR_COLOR}
              name="Mica"
              from={[-260, -120]}
              to={[280, -150]}
            >
              <h1 className="text-[clamp(2.75rem,14.5vw,5rem)] md:text-[clamp(3rem,6.7vw,5.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-[#0a0a0a]">
                <NoisyText text="Mica Danah" strength="lg" className="block whitespace-nowrap" />
                <span className="block whitespace-nowrap">
                  <NoisyText text="Paris" strength="lg" />
                </span>
              </h1>
            </BuildBlock>

            {/* 2. Role: one clean line, semibold, clearly second in the hierarchy */}
            <BuildBlock
              play={play}
              delay={T.role}
              color={CURSOR_COLOR}
              name="Danah"
              from={[-230, 120]}
              to={[240, -70]}
              className="mt-5 sm:mt-6"
            >
              <p className="max-w-xl text-balance text-xl sm:text-2xl md:text-xl lg:text-[1.6rem] font-semibold leading-tight tracking-tight text-slate-800">
                <NoisyText text={role} strength="sm" accentAmp />
              </p>
            </BuildBlock>

            {/* What an employer gets, in one sentence */}
            <SwarmBlock play={play} delay={T.location - 0.15} className="mt-3">
              <p className="max-w-md text-pretty text-[15px] leading-relaxed text-slate-600 lg:text-base">
                I learn how a business works, then design and build the software it needs.
              </p>
            </SwarmBlock>

            {/* 3. Location: quiet line */}
            <SwarmBlock play={play} delay={T.location} className="mt-3">
              <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-pink-500" />
                Based in the Philippines
              </p>
            </SwarmBlock>

            {/* 5. Actions: macOS Aqua jelly + frosted glass buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3.5">
              {/* Pink Jelly Pill Button for Resume */}
              <BuildBlock
                play={play}
                delay={T.buttons}
                color={CURSOR_COLOR}
                name="Bot"
                from={[-200, 160]}
                to={[-120, 190]}
              >
                <a
                  href={PORTFOLIO_DATA.profile.resumePath}
                  download="MicaDanahParis_Resume.pdf"
                  onClick={() => {
                    playUiClick(true);
                    onResumeClick?.();
                  }}
                  className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[var(--jelly-border)] px-3.5 py-2 sm:px-6 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-[var(--jelly-ink)] transition hover:brightness-105 active:translate-y-px active:brightness-95 shadow-md"
                  style={{
                    background:
                      "var(--jelly-bg)",
                    boxShadow:
                      "var(--jelly-shadow)",
                    textShadow: "0 1px 0 rgba(255,255,255,0.55)",
                  }}
                >
                  {/* Specular highlight shine */}
                  <span className="pointer-events-none absolute inset-x-3 top-[3px] h-[44%] rounded-full bg-gradient-to-b from-white/80 to-white/10" />
                  <FileDown className="relative h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="relative">Download Resume</span>
                </a>
              </BuildBlock>

              {/* Frosted silver glass button for Read Story */}
              {onScrollDown && (
                <BuildBlock
                  play={play}
                  delay={T.buttons + 0.25}
                  color={CURSOR_COLOR}
                  name="Danah"
                  from={[220, 170]}
                  to={[160, 200]}
                >
                  <button
                    type="button"
                    onClick={onScrollDown}
                    className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-slate-300/80 px-3.5 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-slate-800 transition hover:bg-white active:translate-y-px active:brightness-95 shadow-xs"
                    style={{
                      background: "linear-gradient(180deg, #ffffff 0%, #f2f2f2 100%)",
                      boxShadow:
                        "inset 0 1px 1px rgba(255,255,255,1), inset 0 -1px 2px rgba(23,23,23,0.08), 0 8px 16px -8px rgba(23,23,23,0.25)",
                    }}
                  >
                    <span>See my work</span>
                    <ArrowDown className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-500" />
                  </button>
                </BuildBlock>
              )}

            </div>
          </div>

          {/* Right Column: butterfly or star lily (forms itself on boot) */}
          <div className={`relative min-w-0 overflow-visible ${phase === "done" ? "z-10" : "z-[110]"}`}>
            <div className="w-full">
              <div
                className="relative h-[clamp(280px,80vw,420px)] w-full md:h-[clamp(420px,56vw,560px)] lg:h-[clamp(540px,calc(100svh-110px),740px)]"
              >
                <div className="absolute inset-0">
                  <GlowSubject key={lily ? "lily" : "butterfly"} kind={lily ? "lily" : "butterfly"} play={phase !== "wait"} intro={phase} onReady={onReady} angleLabelRef={angleRef} statusRef={statusRef} />
                </div>

                {/* Floating editorial ASCII telemetry */}
                <SwarmBlock
                  play={play}
                  delay={T.hud}
                  className="pointer-events-none absolute left-0 top-1 sm:top-4 lg:top-auto lg:bottom-0"
                >
                  <div className="font-mono text-[9px] sm:text-[10px] leading-relaxed text-slate-500 select-none">
                    <p className="font-semibold tracking-wider text-slate-600">SUBJECT: {lily ? "STAR LILY" : "BLUE MORPHO"}</p>
                    <p className="hidden sm:block">CHARSET: 7 8 W S A</p>
                    <p className="hidden sm:block">{lily ? "PETALS: 06" : "WINGS: 04"} &middot; DENSITY: ULTRA</p>
                    <p className="hidden sm:block">MODE: {lily ? "PIXEL" : "LIGHT"} TO TEXT</p>
                    <p className="font-semibold tracking-wider">
                      STATUS: <span ref={statusRef}>STANDBY</span>
                    </p>
                  </div>
                </SwarmBlock>

                <SwarmBlock
                  play={play}
                  delay={T.hud + 0.6}
                  className="pointer-events-none absolute bottom-0 right-0"
                >
                  <div className="text-right font-mono text-[9px] sm:text-[10px] leading-relaxed text-slate-500 select-none">
                    <p>
                      {lily ? "ROT" : "WING"}: <span ref={angleRef} className="font-semibold text-pink-600">034°</span>
                    </p>
                    <p className="tracking-wider">{lily ? "DRAG TO SPIN" : "TAP TO FLUTTER"}</p>
                  </div>
                </SwarmBlock>
              </div>

              {/* Folders scattered around the flower, draggable (large screens) */}
              {phase === "done" && (
                <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
                  {FOLDERS.map((f, i) => (
                    <div key={f.id} className={`absolute ${f.pos} pointer-events-auto`}>
                      <div className="hs-float" style={{ animationDelay: `${i * -1.1}s` }}>
                        <DropIn
                          play={play}
                          delay={T.folders + i * 0.14}
                          color={CURSOR_COLOR}
                          name={CURSOR_NAMES[i % CURSOR_NAMES.length]}
                          from={[i % 2 ? 140 : -140, i % 3 ? -170 : 170]}
                        >
                          <DraggableFolder label={f.label} rot={f.rot} onOpen={() => openFolder(f.id)} />
                        </DropIn>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Phones and tablets: every folder visible in an even grid, no sideways scrolling */}
        <div className="relative z-10 mt-5 grid grid-cols-4 justify-items-center gap-y-4 md:grid-cols-8 lg:hidden">
          {FOLDERS.map((f, i) => (
            <DropIn
              key={f.id}
              play={play}
              delay={0.6 + i * 0.06}
              color={CURSOR_COLOR}
              name={CURSOR_NAMES[i % CURSOR_NAMES.length]}
              from={[0, 60]}
              showCursor={false}
            >
              <DraggableFolder
                label={f.label}
                rot={f.rot}
                size="sm"
                draggable={false}
                onOpen={() => openFolder(f.id)}
              />
            </DropIn>
          ))}
        </div>
      </div>
    </section>
  );
};