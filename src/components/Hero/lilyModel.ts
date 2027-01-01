/**
 * The star lily as 3D surfaces: six broad petals, stamens, stem and three leaves.
 * Built with y pointing up, stored with y pointing down like the rest of the hero.
 */
type V3 = [number, number, number];
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** What a surface is made of (the shader colours each) */
const PETAL = 0, GREEN = 1, THREAD = 2, POLLEN = 3, PISTIL = 4;

/** The flower's own units per stored unit */
export const LILY_UNIT = 1.818;

export const VERTEX: [string, number][] = [["aPos", 3], ["aNormal", 3], ["aUv", 2], ["aKind", 2]];
const STRIDE = 10;

export interface LilyModel {
  mesh: Float32Array;
  /** pieces drawn back to front: first vertex, count, centre */
  parts: { first: number; count: number; centre: V3 }[];
  forming: Float32Array;
  clinging: Float32Array;
}

let cached: LilyModel | null = null;

export function getLily(): LilyModel {
  if (cached) return cached;
  let seed = 42;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const out: number[] = [];
  const parts: LilyModel["parts"] = [];

  /** Adds everything `build` draws as one piece */
  const part = (build: () => void) => {
    const first = out.length / STRIDE;
    build();
    const count = out.length / STRIDE - first;
    const centre: V3 = [0, 0, 0];
    for (let i = first; i < first + count; i++) for (let k = 0; k < 3; k++) centre[k] += out[i * STRIDE + k] / count;
    parts.push({ first, count, centre });
  };

  /** A curved sheet: at(u, v) with u 0..1 along it and v -1..1 across it */
  const sheet = (at: (u: number, v: number) => V3, nu: number, nv: number, kind: number) => {
    const own = rnd();
    const e = 0.004;
    const grid = Array.from({ length: (nu + 1) * (nv + 1) }, (_, i) => {
      const u = Math.floor(i / (nv + 1)) / nu, v = ((i % (nv + 1)) / nv) * 2 - 1;
      const p = at(u, v);
      const uu = Math.min(1 - e, Math.max(e, u));
      const n = unit(cross(add(at(uu + e, v), at(uu - e, v), -1), add(at(uu, v + e), at(uu, v - e), -1)));
      return [p[0] / LILY_UNIT, -p[1] / LILY_UNIT, p[2] / LILY_UNIT, n[0], -n[1], n[2], u, v, kind, own];
    });
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const a = i * (nv + 1) + j, b = a + nv + 1;
        for (const k of [a, b, a + 1, a + 1, b, b + 1]) out.push(...grid[k]);
      }
  };

  /** A round stalk along a path */
  const tube = (path: (t: number) => V3, radius: (t: number) => number, n: number, kind: number) =>
    sheet((u, v) => {
      const t = unit(add(path(Math.min(1, u + 0.01)), path(Math.max(0, u - 0.01)), -1));
      const a = unit(cross(t, Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), b = cross(t, a);
      const r = radius(u), th = v * Math.PI;
      return add(add(path(u), a, Math.cos(th) * r), b, Math.sin(th) * r);
    }, n, 8, kind);

  /** The flower head leans toward the viewer */
  const HEAD_Y = 0.25, LEAN = 0.44;
  const head = ([x, y, z]: V3): V3 => [
    x, y * Math.cos(LEAN) - z * Math.sin(LEAN) + HEAD_Y, y * Math.sin(LEAN) + z * Math.cos(LEAN),
  ];
  const around = (r: number, a: number, y: number): V3 => [r * Math.cos(a), y, r * Math.sin(a)];

  const stemX = (y: number) => 0.14 * Math.sin(-y * 0.9);
  part(() => tube((t) => [stemX(-3.2 * t), HEAD_Y - 3.2 * t, 0], (t) => 0.065 * (1 + 0.3 * t), 40, GREEN));

  /** A broad leaf that rises, then bends over */
  const leaf = (from: number, phi: number, len: number, wide: number) =>
    part(() => sheet((u, v) => {
      const w = v * wide * Math.sin(Math.PI * Math.pow(u, 0.85)), r = len * u;
      return [
        stemX(from) + r * Math.cos(phi) - w * Math.sin(phi),
        from + HEAD_Y + 0.5 * len * u - 0.65 * len * u * u,
        r * Math.sin(phi) + w * Math.cos(phi),
      ];
    }, 30, 8, GREEN));
  leaf(-0.6, 0.6, 1.45, 0.26);
  leaf(-1.2, Math.PI + 0.45, 1.35, 0.24);
  leaf(-1.8, 0.9 + Math.PI * 0.5, 1.2, 0.22);

  for (let k = 0; k < 6; k++) {
    const inner = k % 2 === 1;
    const phi = (k * Math.PI) / 3 + (inner ? 0.06 : 0);
    part(() => sheet((u, v) => {
      const r = (inner ? 1.48 : 1.62) * Math.pow(u, 0.9);
      const w = v * 0.52 * Math.sin(Math.PI * Math.pow(u, 0.68)) * (1 - 0.12 * u * u * u);
      const y = 0.92 * Math.pow(u, 0.78) - 0.38 * u * u + (inner ? 0.16 * u : 0)
        + 0.22 * v * v * Math.sin(Math.PI * u) + 0.02 * Math.sin(u * 14 + v * 3.5);
      return head([r * Math.cos(phi) - w * Math.sin(phi), y, r * Math.sin(phi) + w * Math.cos(phi)]);
    }, 40, 16, PETAL));
  }

  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 + 0.28, tip = 0.65;
    part(() => {
      tube((t) => head(around(0.75 * Math.pow(t, 0.85), a, 0.12 + 0.75 * t - 0.22 * t * t)), () => 0.011, 16, THREAD);
      const turn = (rnd() - 0.5) * 0.5;
      tube((t) => head(add(around(0.75, a, tip), [-Math.sin(a + turn), 0.25, Math.cos(a + turn)], (t - 0.5) * 0.2)),
        (t) => 0.034 * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * t)), 0.5), 8, POLLEN);
    });
  }
  part(() => tube((t) => head(around(0.08 * t, Math.PI / 2 - t * 2, 0.18 + 0.88 * t)), (t) => 0.016 + 0.03 * Math.pow(t, 14), 16, PISTIL));

  /* Dust: spread evenly over every surface */
  const mesh = new Float32Array(out);
  const tris = mesh.length / STRIDE / 3;
  const sums = new Float32Array(tris);
  let total = 0;
  const corner = (t: number, k: number): V3 => {
    const o = (t * 3 + k) * STRIDE;
    return [mesh[o], mesh[o + 1], mesh[o + 2]];
  };
  for (let t = 0; t < tris; t++) {
    const a = corner(t, 0);
    total += Math.hypot(...cross(add(corner(t, 1), a, -1), add(corner(t, 2), a, -1)));
    sums[t] = total;
  }
  const scatter = (count: number) => {
    const dots = new Float32Array(count * 8);
    for (let n = 0; n < count; n++) {
      const want = rnd() * total;
      let lo = 0, hi = tris - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sums[mid] < want) lo = mid + 1;
        else hi = mid;
      }
      let i = rnd(), j = rnd();
      if (i + j > 1) { i = 1 - i; j = 1 - j; }
      const a = corner(lo, 0);
      const p = add(add(a, add(corner(lo, 1), a, -1), i), add(corner(lo, 2), a, -1), j);
      const o = lo * 3 * STRIDE;
      // roots first, petals last
      const order = Math.min(1, Math.max(0, (1.6 - p[1]) / 2.3)) * 0.62 + rnd() * 0.38;
      dots.set([...p, mesh[o + 8], mesh[o + 6], order, rnd(), rnd()], n * 8);
    }
    return dots;
  };
  return (cached = { mesh, parts, forming: scatter(42000), clinging: scatter(2400) });
}
