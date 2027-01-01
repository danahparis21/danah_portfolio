import { glyph, noise, sample, shapeMask, type ShapeName } from "@/utils/ascii";

/**
 * The keyboard's little screen. At rest, a lily turns (or a butterfly flaps) while greetings form out
 * of the noise. Press a key and the characters rearrange into that key's icon,
 * with its details typed beside it. Used by the 3D monitor and the phone screen.
 */
export const SCREEN_W = 1024;
export const SCREEN_H = 512;

const COLS = 92;
const ROWS = 30;
const CW = SCREEN_W / COLS;
const CH = 432 / ROWS;
const WORDS = ["hi!", "hello", "kamusta"];
const HOLD = 3.4; // seconds per word

export interface ScreenColors {
  bg: string;
  dim: string;
  mid: string;
  bright: string;
  accent: string;
  /** default theme: a butterfly beside the greeting instead of the lily */
  butterfly?: boolean;
}

let masks: Float32Array[] | null = null;

/** Each word drawn small, then read back as brightness per character cell. */
function wordMasks() {
  if (masks) return masks;
  const c = document.createElement("canvas");
  c.width = COLS * 4;
  c.height = ROWS * 4;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  masks = WORDS.map((word) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    // cells are taller than wide, so stretch the word to keep its letters in proportion
    g.setTransform(CH / CW, 0, 0, 1, COLS * 4 * 0.33, ROWS * 2);
    g.font = "800 64px system-ui, sans-serif";
    const size = Math.min(76, (64 * COLS * 4 * 0.58) / (g.measureText(word).width * (CH / CW)));
    g.font = `800 ${size}px system-ui, sans-serif`;
    // long words come out short, so make them taller to stay readable
    g.scale(1, Math.min(1.7, 76 / size));
    g.fillText(word, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    const m = new Float32Array(COLS * ROWS);
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) {
        let sum = 0;
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) sum += d[((y * 4 + j) * c.width + x * 4 + i) * 4 + 3];
        m[y * COLS + x] = sum / 4080;
      }
    return m;
  });
  return masks;
}

export interface ScreenKey {
  art: ShapeName;
  title: string;
  text: string;
  action?: string;
}

const ICON_X = 19; // centre of the icon, in columns
const ICON_ROWS = 25;
const ICON_COLS = (ICON_ROWS * CH) / CW;
const TEXT_COL = 38;

/** How each icon moves: size and tilt over time */
function pose(art: ShapeName, t: number): [number, number] {
  if (art === "heart") return [1 + 0.1 * Math.pow(Math.max(0, Math.sin(t * 6)), 3), 0];
  if (art === "call") return [1, Math.sin(t * 2) > 0 ? Math.sin(t * 34) * 0.09 : 0];
  return [1 + Math.sin(t * 1.6) * 0.025, Math.sin(t * 1.1) * 0.07];
}

export function drawScreen(
  g: CanvasRenderingContext2D,
  t: number,
  col: ScreenColors,
  key: ScreenKey | null,
  before: ScreenKey | null,
  since: number,
) {
  const words = wordMasks();
  g.fillStyle = col.bg;
  g.fillRect(0, 0, SCREEN_W, SCREEN_H);
  g.font = `700 ${CH}px ui-monospace, Menlo, monospace`;
  g.textAlign = "center";
  g.textBaseline = "middle";

  const at = Math.floor(t / HOLD);
  const wordMix = Math.min(1, (t - at * HOLD) / 0.9);
  const now = words[at % words.length];
  const last = words[(at + words.length - 1) % words.length];
  const step = Math.floor(t * 8);
  const cx = COLS * 0.82;
  const cy = ROWS * 0.5;
  const open = 0.86 + 0.14 * Math.sin(t * 0.9);
  const mix = Math.min(1, since / 0.8);

  // [brightness, colour] of one cell of the greeting
  const greeting = (x: number, y: number, seed: number): [number, string] => {
    const i = y * COLS + x;
    const word = seed < wordMix ? now[i] : last[i];
    if (col.butterfly) {
      const flap = 0.5 + 0.5 * Math.abs(Math.sin(t * 1.3));
      const px = ((x - cx) * CW) / (ICON_ROWS * 0.9 * CH) / flap, py = (y - cy) / (ICON_ROWS * 0.9);
      const wing = Math.abs(px) < 0.5 && Math.abs(py) < 0.5 ? sample(shapeMask("butterfly"), 0.5 + px, 0.5 + py, 0.01, 0.013) : 0;
      return [Math.max(word, wing), word > 0.4 ? col.bright : wing > 0.6 ? col.accent : col.mid];
    }
    // six-petal lily, turning slowly
    const dx = ((x - cx) * CW) / CH;
    const dy = y - cy;
    const r = Math.hypot(dx, dy) / (ROWS * 0.5);
    const a = Math.atan2(dy, dx) + t * 0.22;
    const petal = Math.pow(Math.abs(Math.cos(a * 3)), 0.7) * open;
    const inside = Math.max(0, petal - r) / (petal + 0.05);
    const vein = Math.pow(Math.abs(Math.cos(a * 3)), 40);
    const flower = r < petal ? Math.min(1, 0.25 + inside * 0.75 + vein * 0.3) : 0;
    return [Math.max(word, flower), flower && r < 0.16 ? col.accent : word > 0.4 ? col.bright : col.mid];
  };

  const icon = (k: ScreenKey) => {
    const mask = shapeMask(k.art);
    const [size, tilt] = pose(k.art, t);
    const c = Math.cos(-tilt) / size, s = Math.sin(-tilt) / size;
    const shine = ((t * 0.45) % 2) - 0.4;
    return (x: number, y: number): [number, string] => {
      const px = (x - ICON_X) / ICON_COLS, py = (y - ROWS * 0.5) / ICON_ROWS;
      const v = sample(mask, 0.5 + px * c - py * s, 0.5 + px * s + py * c, 0.01, 0.013);
      const lit = Math.abs(px + py * 0.4 + 0.5 - shine) < 0.09;
      return [v, v > 0.12 && lit ? col.accent : v > 0.6 ? col.bright : col.mid];
    };
  };
  const cellNow = key ? icon(key) : null;
  const cellBefore = before ? icon(before) : null;

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const seed = noise(x, y);
      // every cell switches at its own moment, so one picture dissolves into the next
      const source = noise(y, x) < mix ? cellNow : cellBefore;
      let [v, color] = source ? source(x, y) : greeting(x, y, seed);

      if (v < 0.12) {
        // quiet drifting signal in the background
        if (key && x >= TEXT_COL - 2) continue;
        const wave = Math.sin(x * 0.16 + t * 1.1 + Math.sin(y * 0.5 + t * 0.5) * 1.6);
        v = wave > 0.45 && noise(x + step * 0.37, y) > 0.55 ? 0.16 : 0;
        color = col.dim;
      } else {
        v = Math.max(0.12, v - noise(x, y + step) * 0.14);
      }
      if (v <= 0) continue;
      g.fillStyle = color;
      g.fillText(glyph(v), (x + 0.5) * CW, 14 + (y + 0.5) * CH);
    }
  }

  g.textAlign = "left";
  const cursor = (x: number, y: number, h: number) => {
    if (t % 1 >= 0.55) return;
    g.fillStyle = col.accent;
    g.fillRect(x, y - h / 2, h / 2, h);
  };

  if (!key) {
    const line = "Press a key to say hi.";
    g.font = "600 30px ui-monospace, Menlo, monospace";
    g.fillStyle = col.bright;
    g.fillText(line, 40, 474);
    cursor(48 + g.measureText(line).width, 474, 32);
    return;
  }

  // details typed out beside the icon
  const x = TEXT_COL * CW + 8;
  const room = SCREEN_W - x - 32;
  let left = Math.floor(Math.max(0, since - 0.35) * 46);
  const lines: [string, string, number, string][] = [
    [key.title, "700", 46, col.bright],
    [key.text, "500", 33, col.mid],
    [key.action ? `[ ${key.action} ]` : "", "700", 33, col.accent],
  ];
  let y = 178;
  for (const [text, weight, size, color] of lines) {
    g.font = `${weight} ${size}px ui-monospace, Menlo, monospace`;
    const fit = Math.min(size, (size * room) / Math.max(1, g.measureText(text).width));
    g.font = `${weight} ${fit}px ui-monospace, Menlo, monospace`;
    g.fillStyle = color;
    const part = text.slice(0, left);
    g.fillText(part, x, y);
    if (left > 0 && left < text.length) cursor(x + g.measureText(part).width + 6, y, fit);
    left -= text.length;
    y += 76;
  }
}
