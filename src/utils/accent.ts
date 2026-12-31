"use client";

import { useSyncExternalStore } from "react";
import { ACCENT_KEY } from "./themeBoot";

export type Accent = "neutral" | "pink";

const EVENT = "portfolio-accent-change";

export const getAccent = (): Accent =>
  document.documentElement.dataset.accent === "pink" ? "pink" : "neutral";

function apply(accent: Accent) {
  const root = document.documentElement;
  if (accent === "pink") root.dataset.accent = "pink";
  else delete root.dataset.accent;
  try {
    localStorage.setItem(ACCENT_KEY, accent);
  } catch {
    /* private browsing: the choice just isn't remembered */
  }
  window.dispatchEvent(new Event(EVENT));
}

let spreads = 0;

/** Changes the colours. Where the browser can, they spread over the page in a circle from `from`. */
export function setAccent(accent: Accent, from?: { x: number; y: number }) {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return apply(accent);

  const { x, y } = from ?? { x: innerWidth / 2, y: innerHeight / 2 };
  root.style.setProperty("--spread-x", `${x}px`);
  root.style.setProperty("--spread-y", `${y}px`);
  root.style.setProperty("--spread-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  root.dataset.spread = "";
  const id = ++spreads;
  const transition = document.startViewTransition(async () => {
    apply(accent);
    await new Promise((done) => setTimeout(done, 40)); // let React repaint in the new colours first
  });
  transition.ready.catch(() => {}); // skipped when pressed again quickly; the colours still change
  transition.finished.finally(() => {
    if (id === spreads) delete root.dataset.spread;
  });
}

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
};

/** Current accent, for things CSS variables can't reach (canvas and 3D). */
export const useAccent = (): Accent =>
  useSyncExternalStore(subscribe, getAccent, () => "neutral");
