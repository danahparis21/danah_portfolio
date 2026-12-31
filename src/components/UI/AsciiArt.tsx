"use client";

import React, { useEffect, useRef } from "react";
import { glyph, noise, sample, shapeMask, type ShapeName } from "@/utils/ascii";

const CW = 7;
const CH = 12;
/** Fewer, bigger characters when the drawing is small, so it stays readable */
const gridFor = (width: number) => (width < 130 ? [26, 15] : width < 230 ? [36, 21] : [46, 27]);

/**
 * An animated ASCII drawing in the current text colour. It forms out of noise,
 * sways, catches a moving shine, and scatters under the pointer. It only runs
 * while on screen, 12 times a second.
 */
export const AsciiArt: React.FC<{ shape: ShapeName; className?: string }> = ({ shape, className = "" }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mask = shapeMask(shape);
    let COLS = 0;
    let ROWS = 0;
    const fit = () => {
      [COLS, ROWS] = gridFor(c.clientWidth);
      c.width = COLS * CW * 2;
      c.height = ROWS * CH * 2;
    };
    const pointer = { x: -99, y: -99 };
    let timer: ReturnType<typeof setInterval> | undefined;
    let t = reduced ? 9 : 0;

    const draw = () => {
      g.setTransform(2, 0, 0, 2, 0, 0);
      g.clearRect(0, 0, COLS * CW, ROWS * CH);
      g.fillStyle = getComputedStyle(c).color;
      g.font = `700 ${CH}px ui-monospace, Menlo, monospace`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      const turn = reduced ? 1 : Math.cos(Math.sin(t * 0.8) * 0.7);
      const formed = t / 1.4;
      const step = Math.floor(t * 6);
      const shine = ((t * 0.32) % 1.8) - 0.4;
      for (let y = 0; y < ROWS; y++)
        for (let x = 0; x < COLS; x++) {
          const u = (x + 0.5) / COLS, v = (y + 0.5) / ROWS;
          let d = sample(mask, 0.5 + (u - 0.5) / turn, v, 0.25 / COLS, 0.25 / ROWS);
          if (noise(x, y) > formed) d = noise(x + step, y) * 0.3;
          if (d < 0.08) continue;
          d = d * 0.9 - noise(x, y + step) * 0.12;
          d += Math.max(0, 1 - Math.abs(u + v * 0.35 - shine) * 9) * 0.3;
          const near = Math.hypot((x - pointer.x) * CW, (y - pointer.y) * CH);
          const push = near < 46 ? (1 - near / 46) * 16 : 0;
          const a = Math.atan2(y - pointer.y, x - pointer.x);
          g.fillText(glyph(Math.max(0.1, Math.min(1, d))), (x + 0.5) * CW + Math.cos(a) * push, (y + 0.5) * CH + Math.sin(a) * push);
        }
    };

    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (!e.isIntersecting) return;
      fit(); // the window may have changed size while this was off screen
      draw();
      if (!reduced) timer = setInterval(() => { t += 1 / 12; draw(); }, 1000 / 12);
    });
    io.observe(c);

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * COLS;
      pointer.y = ((e.clientY - r.top) / r.height) * ROWS;
    };
    const leave = () => { pointer.x = pointer.y = -99; };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    return () => {
      clearInterval(timer);
      io.disconnect();
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerleave", leave);
    };
  }, [shape]);

  return <canvas ref={ref} aria-hidden className={`ascii-art ${className}`} />;
};
