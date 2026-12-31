"use client";

import React from "react";
import { setAccent, useAccent } from "@/utils/accent";
import { playUiClick } from "@/utils/sound";

/** Floating chrome bunny: click it and it turns pink, and the colour spreads over the page from it. */
export const PinkModeButton: React.FC = () => {
  const on = useAccent() === "pink";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Pink Mode"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        playUiClick(true);
        setAccent(on ? "neutral" : "pink", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      className="pink-fab"
    >
      <span className="pink-fab-bunny" />
    </button>
  );
};
