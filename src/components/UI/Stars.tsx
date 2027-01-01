import React from "react";

/* [left %, top %, size px, twinkle seconds] */
const GLOWING = [[6, 20, 46, 5.2], [55, 11, 52, 7], [95, 50, 38, 5.9]];

/** A light scatter of stars inside one section (dark mode only). Styles are in theme.css. */
export const Stars: React.FC<{ seed?: number; comet?: boolean }> = ({ seed = 11, comet }) => {
  let n = seed; // seeded, so the server and the browser draw the same stars
  const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const dust = Array.from({ length: 42 }, () => ({
    cx: `${(rnd() * 100).toFixed(2)}%`,
    cy: `${(rnd() * 100).toFixed(2)}%`,
    r: (0.45 + rnd() * rnd() * 1.1).toFixed(2),
    opacity: (0.25 + rnd() * 0.5).toFixed(2),
  }));
  return (
    <div aria-hidden className="stars">
      <svg>{dust.map((s, i) => <circle key={i} {...s} />)}</svg>
      {GLOWING.map(([x, y, size, t], i) => (
        <span
          key={i}
          className="sky-star"
          style={{ left: `${x}%`, top: `${y}%`, "--s": `${size}px`, "--t": `${t}s`, "--d": `${-i * 1.7}s` } as React.CSSProperties}
        />
      ))}
      {comet && <span className="sky-comet" />}
    </div>
  );
};
