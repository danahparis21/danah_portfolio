"use client";

import React, { useEffect, useRef } from "react";
import { setAccent, useAccent } from "@/utils/accent";
import { setSiteIcon } from "@/utils/siteIcon";
import { playUiClick } from "@/utils/sound";

/** Smaller and closer to the edge on phones; keep in step with .pink-fab in theme.css */
const box = () => (window.matchMedia("(max-width: 639px)").matches ? { size: 36, gap: 6 } : { size: 60, gap: 12 });
const TOP = 46; // stays below the menu bar
const SPOT_KEY = "danah-sphere";

type Side = "left" | "right" | "top" | "bottom";
/** Which edge it rests on, and how far along that edge (0 to 1), so it still fits when the window changes */
type Spot = { side: Side; along: number };

const limits = () => {
  const { size, gap } = box();
  return {
    left: gap,
    top: TOP,
    right: document.documentElement.clientWidth - size - gap,
    bottom: window.innerHeight - size - gap,
  };
};
const between = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Floating glass sphere: click for Pink Mode (the colour spreads from it), or drag it to any side of the screen. */
export const PinkModeButton: React.FC = () => {
  const on = useAccent() === "pink";
  const ref = useRef<HTMLButtonElement>(null);
  const spot = useRef<Spot>({ side: "right", along: 1 });
  const drag = useRef({ active: false, moved: false, dx: 0, dy: 0, x: 0, y: 0 });
  useEffect(() => setSiteIcon(on ? "pink" : "neutral"), [on]);

  const moveTo = (x: number, y: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.left = el.style.top = "0";
    el.style.right = el.style.bottom = "auto";
    el.style.translate = `${x}px ${y}px`;
  };
  const settle = (next: Spot, save = true) => {
    spot.current = next;
    const b = limits();
    const x = next.side === "left" || next.side === "right" ? b[next.side] : b.left + (b.right - b.left) * next.along;
    const y = next.side === "top" || next.side === "bottom" ? b[next.side] : b.top + (b.bottom - b.top) * next.along;
    moveTo(x, y);
    if (!save) return;
    try {
      localStorage.setItem(SPOT_KEY, JSON.stringify(next));
    } catch {
      /* private browsing: the place just isn't remembered */
    }
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SPOT_KEY) ?? "null");
      if (["left", "right", "top", "bottom"].includes(saved?.side) && Number.isFinite(saved.along))
        spot.current = { side: saved.side, along: between(saved.along, 0, 1) };
    } catch {
      /* nothing usable saved: start at the bottom right */
    }
    const fit = () => settle(spot.current, false);
    fit();
    // glide only from now on, so it never flies in from the corner when the page opens
    const id = requestAnimationFrame(() => ref.current?.setAttribute("data-placed", ""));
    window.addEventListener("resize", fit);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", fit);
    };
  }, []);

  const release = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    ref.current?.removeAttribute("data-dragging");
    if (!d.moved) return;
    // rest on whichever side is closest
    const b = limits();
    const gaps: [Side, number][] = [["left", d.x - b.left], ["right", b.right - d.x], ["top", d.y - b.top], ["bottom", b.bottom - d.y]];
    const side = gaps.reduce((a, c) => (c[1] < a[1] ? c : a))[0];
    const along = side === "left" || side === "right" ? (d.y - b.top) / (b.bottom - b.top) : (d.x - b.left) / (b.right - b.left);
    settle({ side, along: between(along, 0, 1) });
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Pink Mode"
      aria-description="Drag, or use the arrow keys, to move it to another side of the screen"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        const r = e.currentTarget.getBoundingClientRect();
        drag.current = { active: true, moved: false, dx: e.clientX - r.left, dy: e.clientY - r.top, x: r.left, y: r.top };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.active) return;
        const x = e.clientX - d.dx, y = e.clientY - d.dy;
        if (!d.moved && Math.hypot(x - d.x, y - d.y) < 6) return; // a slightly shaky click is still a click
        d.moved = true;
        const b = limits();
        d.x = between(x, b.left, b.right);
        d.y = between(y, b.top, b.bottom);
        e.currentTarget.setAttribute("data-dragging", "");
        moveTo(d.x, d.y);
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onKeyDown={(e) => {
        const side = ({ ArrowLeft: "left", ArrowRight: "right", ArrowUp: "top", ArrowDown: "bottom" } as Record<string, Side>)[e.key];
        if (!side) return;
        e.preventDefault();
        settle({ side, along: 0.5 });
      }}
      onClick={(e) => {
        if (drag.current.moved) {
          drag.current.moved = false; // that was a drag, not a click
          return;
        }
        const r = e.currentTarget.getBoundingClientRect();
        playUiClick(true);
        setAccent(on ? "neutral" : "pink", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="pink-fab"
    >
      <Sphere />
    </button>
  );
};

/** A clear glass ball, or a pink bubble in Pink Mode (theme.css sets the colours). */
const Sphere = () => (
  <svg viewBox="0 0 100 100" className="pink-fab-sphere" aria-hidden>
    <defs>
      <linearGradient id="orb-body" x1=".4" y1="0" x2=".55" y2="1">
        <stop offset="0" stopColor="var(--orb-1)" />
        <stop offset=".5" stopColor="var(--orb-2)" />
        <stop offset=".8" stopColor="var(--orb-3)" />
        <stop offset="1" stopColor="var(--orb-4)" />
      </linearGradient>
      <radialGradient id="orb-edge">
        <stop offset=".8" stopColor="var(--orb-rim)" stopOpacity="0" />
        <stop offset=".94" stopColor="var(--orb-rim)" stopOpacity=".35" />
        <stop offset="1" stopColor="var(--orb-rim)" stopOpacity=".95" />
      </radialGradient>
      <linearGradient id="orb-film" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="var(--orb-film-1)" />
        <stop offset=".35" stopColor="#fff" />
        <stop offset=".65" stopColor="var(--orb-film-2)" />
        <stop offset="1" stopColor="var(--orb-film-3)" />
      </linearGradient>
      <linearGradient id="orb-shine" x1=".3" y1="0" x2=".5" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".55" />
        <stop offset="1" stopColor="#fff" stopOpacity=".98" />
      </linearGradient>
      <linearGradient id="orb-side" x1="0" y1="0" x2=".6" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".75" />
        <stop offset="1" stopColor="#fff" stopOpacity=".15" />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="48" fill="url(#orb-body)" />
    <circle cx="50" cy="50" r="48" fill="url(#orb-edge)" />
    {/* light from a window, bent over the top; a broad one on the right; a thin one low on the left */}
    <path d="M30 28C34 18 44 11 54 11C56 14 57 19 58 23C51 24 46 27 42 32C39 29 35 28 30 28Z" fill="url(#orb-shine)" />
    <path d="M63 12C82 19 93 36 91 52C89 57 85 60 79 61C79 52 76 44 70 38C68 28 66 20 63 12Z" fill="url(#orb-side)" />
    <path d="M9 42C10 58 18 70 31 75C22 74 6 62 9 42Z" fill="#fff" opacity=".6" />
    <path d="M56 91C70 89 80 83 87 73C83 86 69 95 56 91Z" fill="#fff" opacity=".75" />
    <circle cx="50" cy="50" r="47" fill="none" stroke="url(#orb-film)" strokeWidth="1.6" />
    <circle cx="45" cy="38" r="1.1" fill="#fff" />
  </svg>
);
