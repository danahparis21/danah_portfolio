/**
 * Small ASCII engine shared by the section drawings and the keyboard's screen.
 * A shape is painted once on a tiny hidden canvas in a 100 x 100 box; how opaque
 * the paint is becomes how dense the characters are.
 */
export const RAMP = " .:-=+*o%#@";
const SIZE = 100;

export type ShapeName =
  | "mail" | "linkedin" | "github" | "heart" | "resume" | "call" | "puzzle"
  | "house" | "window" | "butterfly" | "chip" | "rosette" | "trophy";

type G = CanvasRenderingContext2D;
const ink = (a: number) => `rgba(255,255,255,${a})`;
const box = (g: G, x: number, y: number, w: number, h: number, r: number, a: number) => {
  g.fillStyle = ink(a);
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};
const line = (g: G, pts: number[], width: number, a = 1) => {
  g.strokeStyle = ink(a);
  g.lineWidth = width;
  g.lineJoin = g.lineCap = "round";
  g.beginPath();
  for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.stroke();
};
const cut = (g: G, fn: () => void) => {
  g.globalCompositeOperation = "destination-out";
  fn();
  g.globalCompositeOperation = "source-over";
};
const icon24 = (g: G, d: string, scale: number, x: number, y: number) => {
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.fillStyle = ink(1);
  g.fill(new Path2D(d));
  g.restore();
};

const GITHUB =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
const PHONE =
  "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";

const SHAPES: Record<ShapeName, (g: G) => void> = {
  mail(g) {
    box(g, 6, 18, 88, 64, 8, 0.3);
    line(g, [13, 76, 13, 27, 50, 56, 87, 27, 87, 76], 13);
  },
  linkedin(g) {
    box(g, 8, 8, 84, 84, 14, 0.95);
    cut(g, () => {
      g.fillStyle = "#000";
      g.fillRect(22, 41, 12, 38);
      g.beginPath();
      g.arc(28, 28, 7.5, 0, 7);
      g.fill();
      g.fillRect(43, 41, 12, 38);
      g.lineWidth = 12;
      g.strokeStyle = "#000";
      g.beginPath();
      g.arc(61, 56, 11.5, Math.PI, 0);
      g.lineTo(72.5, 79);
      g.stroke();
    });
  },
  github: (g) => icon24(g, GITHUB, 3.8, 4.4, 4),
  heart(g) {
    const f = g.createRadialGradient(34, 34, 4, 50, 50, 52);
    f.addColorStop(0, ink(1));
    f.addColorStop(1, ink(0.45));
    g.fillStyle = f;
    g.beginPath();
    g.moveTo(50, 90);
    g.bezierCurveTo(-18, 46, 14, -4, 50, 26);
    g.bezierCurveTo(86, -4, 118, 46, 50, 90);
    g.fill();
  },
  resume(g) {
    g.fillStyle = ink(0.3);
    g.beginPath();
    [20, 5, 62, 5, 82, 25, 82, 95, 20, 95].forEach((_, i, p) => i % 2 || g.lineTo(p[i], p[i + 1]));
    g.fill();
    line(g, [62, 6, 62, 25, 81, 25], 5);
    box(g, 29, 17, 20, 20, 10, 1);
    [48, 60, 72, 84].forEach((y, i) => line(g, [31, y, i === 3 ? 54 : 71, y], 5));
  },
  call(g) {
    icon24(g, PHONE, 3.4, 0, 18);
    g.lineWidth = 6;
    g.lineCap = "round";
    [16, 31].forEach((r, i) => {
      g.strokeStyle = ink(i ? 0.6 : 0.9);
      g.beginPath();
      g.arc(54, 44, r, -Math.PI / 2, 0);
      g.stroke();
    });
  },
  puzzle(g) {
    // two pieces that fit: the business and me
    box(g, 4, 26, 43, 50, 4, 0.95);
    box(g, 51, 26, 45, 50, 4, 0.5);
    g.fillStyle = ink(1);
    cut(g, () => { g.beginPath(); g.arc(57, 51, 14, 0, 7); g.fill(); });
    g.fillStyle = ink(0.95);
    g.beginPath(); g.arc(55, 51, 10.5, 0, 7); g.fill();
    g.fillRect(42, 45, 12, 12);
    g.beginPath(); g.arc(25, 25, 10, 0, 7); g.fill();
    g.fillStyle = ink(0.5);
    g.beginPath(); g.arc(75, 77, 10, 0, 7); g.fill();
  },
  house(g) {
    g.fillStyle = ink(0.95);
    g.beginPath(); g.moveTo(50, 6); g.lineTo(94, 36); g.lineTo(6, 36); g.fill();
    box(g, 14, 38, 72, 42, 1, 0.35);
    [[22, 44], [43, 44], [64, 44], [22, 62], [64, 62]].forEach(([x, y]) => box(g, x, y, 14, 11, 1, 1));
    box(g, 43, 60, 14, 20, 1, 0.95);
    for (const y of [86, 95]) {
      const p: number[] = [];
      for (let x = 2; x <= 98; x += 4) p.push(x, y + Math.sin(x * 0.32 + y) * 2.2);
      line(g, p, 3.6, y === 86 ? 0.8 : 0.5);
    }
  },
  window(g) {
    line(g, [4, 14, 4, 90, 96, 90, 96, 14], 4, 0.75);
    box(g, 2, 8, 96, 13, 5, 1);
    line(g, [32, 37, 14, 56, 32, 75], 9);
    line(g, [68, 37, 86, 56, 68, 75], 9);
    line(g, [58, 34, 42, 79], 9);
  },
  butterfly(g) {
    for (const s of [1, -1]) {
      g.save();
      g.translate(50, 50);
      g.scale(s, 1);
      const f = g.createRadialGradient(4, 0, 2, 20, 0, 46);
      f.addColorStop(0, ink(1));
      f.addColorStop(0.55, ink(0.35));
      f.addColorStop(1, ink(1));
      g.fillStyle = f;
      g.beginPath(); g.moveTo(2, -4); g.bezierCurveTo(12, -48, 56, -50, 46, -14); g.bezierCurveTo(42, 2, 18, 6, 2, 2); g.fill();
      g.beginPath(); g.moveTo(2, 2); g.bezierCurveTo(22, 2, 44, 10, 34, 30); g.bezierCurveTo(26, 46, 8, 30, 2, 8); g.fill();
      cut(g, () => { g.beginPath(); g.arc(33, -22, 5, 0, 7); g.arc(23, 20, 4, 0, 7); g.fill(); });
      line(g, [1, -16, 8, -34, 14, -42], 2.4);
      g.restore();
    }
    line(g, [50, 32, 50, 76], 6);
  },
  chip(g) {
    for (let i = 0; i < 4; i++) {
      const p = 27 + i * 15.3;
      line(g, [p, 4, p, 96], 6, 0.75);
      line(g, [4, p, 96, p], 6, 0.75);
    }
    cut(g, () => g.fillRect(14, 14, 72, 72));
    box(g, 17, 17, 66, 66, 6, 1);
    cut(g, () => { g.beginPath(); g.roundRect(26, 26, 48, 48, 3); g.fill(); });
    line(g, [44, 38, 34, 50, 44, 62], 7);
    line(g, [56, 38, 66, 50, 56, 62], 7);
  },
  rosette(g) {
    line(g, [38, 58, 28, 92], 15, 0.55);
    line(g, [62, 58, 72, 92], 15, 0.55);
    g.fillStyle = ink(0.95);
    g.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, r = i % 2 ? 29 : 37;
      g.lineTo(50 + Math.cos(a) * r, 39 + Math.sin(a) * r);
    }
    g.fill();
    cut(g, () => { g.beginPath(); g.arc(50, 39, 21, 0, 7); g.fill(); });
    line(g, [41, 40, 48, 47, 60, 32], 6);
  },
  trophy(g) {
    g.lineWidth = 7;
    g.strokeStyle = ink(0.55);
    for (const x of [17, 83]) { g.beginPath(); g.arc(x, 26, 12, 0, 7); g.stroke(); }
    cut(g, () => g.fillRect(24, 0, 52, 60));
    const f = g.createLinearGradient(27, 0, 73, 0);
    f.addColorStop(0, ink(0.45)); f.addColorStop(0.28, ink(1)); f.addColorStop(0.62, ink(0.35)); f.addColorStop(1, ink(0.95));
    g.fillStyle = f;
    g.beginPath(); g.moveTo(28, 8); g.lineTo(72, 8); g.bezierCurveTo(72, 44, 64, 56, 50, 60); g.bezierCurveTo(36, 56, 28, 44, 28, 8); g.fill();
    box(g, 25, 4, 50, 7, 3, 1);
    box(g, 45, 58, 10, 18, 1, 0.9);
    box(g, 34, 74, 32, 8, 2, 0.6);
    box(g, 24, 84, 52, 12, 2, 1);
  },
};

const cache = new Map<ShapeName, Float32Array>();

export function shapeMask(name: ShapeName) {
  const hit = cache.get(name);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = SIZE;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  SHAPES[name](g);
  const d = g.getImageData(0, 0, SIZE, SIZE).data;
  const m = new Float32Array(SIZE * SIZE);
  for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] / 255;
  cache.set(name, m);
  return m;
}

/** Brightness around a point; u and v run from 0 to 1 across the shape. */
export function sample(m: Float32Array, u: number, v: number, du = 0.008, dv = 0.011) {
  let sum = 0;
  for (let j = -1; j <= 1; j += 2)
    for (let i = -1; i <= 1; i += 2) {
      const x = Math.floor((u + du * i) * SIZE), y = Math.floor((v + dv * j) * SIZE);
      if (x >= 0 && y >= 0 && x < SIZE && y < SIZE) sum += m[y * SIZE + x];
    }
  return sum / 4;
}

export const noise = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export const glyph = (v: number) => RAMP[Math.max(0, Math.min(RAMP.length - 1, Math.ceil(v * (RAMP.length - 1))))];
