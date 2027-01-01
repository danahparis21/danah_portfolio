/**
 * Paints the butterfly's wings into one data texture (the right side; the left is mirrored).
 * Wing space: the body is at 0,0, x grows outward, y grows down, the wing tip is near x = 1.
 * Upper wing = red (light) + green (cover), lower wing = blue (light) + alpha (cover).
 */
const PX = 300; // pixels per wing unit
export const WING = { x: -0.2, y: -1, w: 1.48, h: 1.98 };
const W = Math.round(WING.w * PX);
const H = Math.round(WING.h * PX);

const FORE =
  "M0-.08C.1-.26.42-.6.78-.74C.93-.79 1.03-.74 1.03-.63C1.02-.48.93-.36.9-.22C.89-.1.84.02.74.05C.5.1.2.08 0 .04Z";
const HIND =
  "M0-.02C.2 0 .52-.02.68.08C.79.14.8.27.75.34C.77.42.71.5.65.52C.65.6.57.66.5.66C.46.73.37.75.31.7C.24.7.18.6.15.5C.08.34.02.18 0-.02Z";

/* Real butterfly veins: a closed cell near the body, then branches running to the edge */
const FORE_VEINS =
  "M0-.06C.15-.25.3-.4.46-.46M0-.02C.16-.08.32-.14.44-.18M.46-.46Q.41-.32.44-.18" +
  "M.46-.46Q.64-.6.8-.73M.46-.46Q.74-.6.98-.7M.45-.38Q.74-.48 1.01-.56M.43-.3Q.7-.34.95-.38M.44-.22Q.7-.22.9-.22M.44-.18Q.66-.1.85-.04M.34-.14Q.54-.02.7.05M0 0C.2.01.42.03.6.06";
const HIND_VEINS =
  "M0 0C.12.03.24.07.36.13M0 .02C.06.14.14.24.24.32M.36.13Q.34.25.24.32" +
  "M.36.13Q.52.08.66.08M.36.14Q.58.15.77.2M.35.2Q.56.26.75.34M.32.25Q.5.38.65.52M.28.29Q.4.48.5.66M.24.32Q.28.52.31.7M.14.24Q.15.4.17.52";

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const noise = (x: number, y: number) => {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = smooth(0, 1, x - ix), fy = smooth(0, 1, y - iy);
  const top = hash(ix, iy) * (1 - fx) + hash(ix + 1, iy) * fx;
  const low = hash(ix, iy + 1) * (1 - fx) + hash(ix + 1, iy + 1) * fx;
  return top * (1 - fy) + low * fy;
};

/** Three box blurs, close to a gaussian. Done by hand because Safari has no canvas blur filter. */
function blur(src: Float32Array, r: number) {
  const a = src.slice();
  const b = new Float32Array(a.length);
  const pass = (from: Float32Array, to: Float32Array, lines: number, len: number, step: number, jump: number) => {
    for (let l = 0; l < lines; l++) {
      const o = l * jump;
      let sum = 0;
      for (let i = 0; i < r; i++) sum += from[o + i * step];
      for (let i = 0; i < len; i++) {
        if (i + r < len) sum += from[o + (i + r) * step];
        if (i - r - 1 >= 0) sum -= from[o + (i - r - 1) * step];
        to[o + i * step] = sum / (2 * r + 1);
      }
    }
  };
  for (let n = 0; n < 3; n++) {
    pass(a, b, H, W, 1, W);
    pass(b, a, W, H, W, 1);
  }
  return a;
}

function raster(path: string, stroke = 0) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.setTransform(PX, 0, 0, PX, -WING.x * PX, -WING.y * PX);
  if (stroke) {
    g.lineWidth = stroke;
    g.lineCap = "round";
    g.stroke(new Path2D(path));
  } else g.fill(new Path2D(path));
  const d = g.getImageData(0, 0, W, H).data;
  return Float32Array.from({ length: W * H }, (_, i) => d[i * 4 + 3] / 255);
}

function paint(path: string, veinPath: string, seed: number, out: Uint8Array, channel: number) {
  const mask = raster(path);
  const edge = blur(mask, 2), deep = blur(mask, 20), halo = blur(mask, 22);
  const vein = blur(raster(veinPath, 0.008), 1), fold = blur(raster(veinPath, 0.02), 7);
  for (let i = 0; i < W * H; i++) {
    const air = halo[i];
    if (air < 0.002) continue;
    const x = (i % W) / PX + WING.x, y = Math.floor(i / W) / PX + WING.y;
    const body = edge[i];
    let light = 0;
    if (body > 0.004) {
      const th = Math.atan2(y + 0.02, x + 0.06), rad = Math.hypot(x, y);
      const inner = smooth(0.45, 1, deep[i]);
      const rays = noise(th * 9 + seed, rad * 1.6) * 0.6 + noise(th * 34 + seed, rad * 2.4) * 0.4;
      const mottle = noise(x * 7 + seed, y * 7) * 0.5 + noise(x * 19, y * 19 + seed) * 0.5;
      const reach = 1 - 0.78 * smooth(0.12, 1, rad); // bright at the body, dim at the edge
      light = (0.16 + 0.84 * inner) * reach * (0.5 + 0.72 * rays) * (0.82 + 0.36 * mottle);
      light += 0.34 * vein[i] * (1 - 0.5 * rad) - 0.16 * fold[i] * inner;
      light += 0.5 * body * (1 - body) * (0.5 + rays); // thin lit rim
    }
    light = clamp(light);
    out[i * 4 + channel] = 255 * light;
    out[i * 4 + channel + 1] = 255 * clamp(body * (0.34 + 0.66 * Math.sqrt(light)) + air * (1 - body) * 0.34);
  }
  return mask;
}

export type Wings = { width: number; height: number; data: Uint8Array; clinging: Float32Array; forming: Float32Array };

let cached: Wings | null = null;
export function getWings(): Wings {
  if (cached) return cached;
  const data = new Uint8Array(W * H * 4);
  const fore = paint(FORE, FORE_VEINS, 40, data, 0);
  const hind = paint(HIND, HIND_VEINS, 11, data, 2);
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* Eight numbers per dot: x, y, lower wing?, side, tone, order, two random */
  const scatter = (count: number, keep: (far: number) => number) => {
    const dots = new Float32Array(count * 8);
    for (let n = 0; n < count; ) {
      const x = rnd() * 1.08, y = rnd() * 1.6 - 0.82;
      const at = Math.floor((y - WING.y) * PX) * W + Math.floor((x - WING.x) * PX);
      const lower = hind[at] > 0.5 && (fore[at] < 0.5 || rnd() < 0.5);
      const far = Math.hypot(x, y);
      if ((!lower && fore[at] < 0.5) || rnd() > keep(far)) continue;
      const light = data[at * 4 + (lower ? 2 : 0)] / 255;
      // the body settles first, the wing tips last
      dots.set([x, y, lower ? 1 : 0, rnd() < 0.5 ? -1 : 1, light, Math.min(1, far * 0.6 + rnd() * 0.38), rnd(), rnd()], n * 8);
      n++;
    }
    return dots;
  };
  // afterwards, dust sits mostly toward the wing edges, where scales rub off
  return (cached = { width: W, height: H, data, clinging: scatter(3600, (far) => 0.1 + far ** 2.5), forming: scatter(34000, () => 1) });
}

/** Body and antennae as a white shape; the shader colours it. */
export const BODY = { x: -0.5, y: -0.85, w: 1, h: 1.45 };
export function paintBody() {
  const S = 420;
  const c = document.createElement("canvas");
  c.width = BODY.w * S;
  c.height = BODY.h * S;
  const g = c.getContext("2d")!;
  g.setTransform(S, 0, 0, S, -BODY.x * S, -BODY.y * S);
  g.fillStyle = g.strokeStyle = "#fff";
  g.lineCap = "round";
  g.shadowColor = "rgba(255,255,255,.55)";
  g.shadowBlur = 16;
  for (const s of [-1, 1]) {
    // a touch of difference between the two, like a living thing
    const tip = s < 0 ? [-0.3, -0.66] : [0.27, -0.7];
    g.lineWidth = 0.0065;
    g.beginPath();
    g.moveTo(s * 0.012, -0.17);
    g.bezierCurveTo(s * 0.05, -0.34, tip[0] * 0.55, -0.55, tip[0], tip[1]);
    g.stroke();
    g.lineWidth = 0.014;
    g.beginPath();
    g.moveTo(tip[0] - s * 0.022, tip[1] + 0.014);
    g.lineTo(tip[0], tip[1]);
    g.stroke();
  }
  g.globalAlpha = 0.9;
  g.beginPath();
  g.ellipse(0, -0.145, 0.026, 0.03, 0, 0, 7); // head
  g.ellipse(0, -0.035, 0.036, 0.092, 0, 0, 7); // thorax
  g.fill();
  g.globalAlpha = 0.72;
  g.fill(new Path2D("M-.026.03C-.034.14-.026.3 0 .42C.026.3.034.14.026.03Z")); // abdomen
  g.globalCompositeOperation = "destination-out";
  g.shadowBlur = 0;
  g.globalAlpha = 0.28;
  g.lineWidth = 0.005;
  for (let y = 0.08; y < 0.36; y += 0.04) {
    g.beginPath();
    g.moveTo(-0.03, y);
    g.quadraticCurveTo(0, y + 0.012, 0.03, y);
    g.stroke();
  }
  return c;
}
