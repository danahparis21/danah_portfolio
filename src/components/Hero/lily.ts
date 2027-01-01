import { getLily, LILY_UNIT, VERTEX } from "./lilyModel";
import { NOISE, PROJECT } from "./glowShaders";
import { rotation, type Actor, type Box, type Gl } from "./GlowSubject";

/* The whole plant sways a little, more toward the top. y grows downward. */
const SWAY = `${PROJECT}
uniform float uDark;
vec3 sway(vec3 p) {
  float high = clamp(1.5 - p.y, 0., 2.4);
  p.x += .012 * high * sin(uTime * .7 + p.y * 1.3);
  p.z += .010 * high * sin(uTime * .53 + p.x * 2.);
  return p;
}`;

const LILY_VS = `${SWAY}
attribute vec3 aPos, aNormal;
attribute vec2 aUv, aKind;
varying vec3 vN;
varying vec2 vUv, vKind;
uniform float uFat;
varying float vZ;
void main() {
  float petal = step(aKind.x, .5);
  vec3 p = aPos + aNormal * petal * .014 * aUv.x * aUv.x * sin(uTime * .9 + aKind.y * 20.);
  p += aNormal * uFat * step(1.5, aKind.x); // stamens are thickened where they are drawn in text
  vN = uRot * aNormal;
  vUv = aUv; vKind = aKind;
  p = sway(p);
  vZ = (uRot * p).z;
  gl_Position = project(p);
}`;

/* Petals like an X-ray: nearly clear where they face you, bright where they turn away */
const LILY_FS = `precision highp float;
uniform float uDark;
varying vec3 vN;
varying vec2 vUv, vKind;
${NOISE}
void main() {
  float u = vUv.x, v = vUv.y, av = abs(v), own = vKind.y * 60.;
  float turned = 1. - abs(normalize(vN).z);
  float rim = pow(turned, 1.7);
  float light, cover = 1.;
  vec3 col;
  if (vKind.x < .5) {
    float fibre = noise(vec2(v * 24. + own, u * 3.5)) * .55 + noise(vec2(v * 62. + own, u * 7.)) * .45;
    float veins = pow(abs(cos(v * 11. * (1. + .25 * u))), 22.) * (1. - smoothstep(.6, .95, av)) * (1. - smoothstep(.75, 1., u));
    float rib = exp(-pow(v / .05, 2.)) * (1. - smoothstep(.8, 1., u));
    float edge = smoothstep(.80, .93, av);
    float heart = 1. - smoothstep(.05, .62, u);
    light = .10 + .58 * rim + .30 * fibre * fibre + .13 * veins + .2 * rib + .34 * edge * (.5 + fibre) + .1 * heart * fibre;
    cover = 1. - smoothstep(.93, 1., av);
    // small dark freckles near the heart
    vec2 cell = vec2(u * 30., v * 7.);
    float spot = step(.62, hash(floor(cell) + own)) * smoothstep(.42, .2, length(fract(cell) - .5))
      * smoothstep(.1, .18, u) * (1. - smoothstep(.36, .52, u)) * (1. - edge);
    vec3 deep = mix(vec3(.84, .20, .47), vec3(.98, .30, .58), uDark);
    vec3 pale = mix(vec3(.95, .55, .71), vec3(1., .78, .87), uDark);
    vec3 line = mix(vec3(.72, .12, .38), vec3(1., .95, .97), uDark);
    col = mix(deep, pale, smoothstep(.05, .7, u));
    col = mix(col, line, clamp(rim * .8 + edge * .55 + veins * .2, 0., 1.));
    col = mix(col, mix(vec3(.50, .66, .20), vec3(.80, .92, .55), uDark), 1. - smoothstep(.03, .17, u));
    col = mix(col, mix(vec3(.50, .04, .24), vec3(.62, .04, .28), uDark), spot);
    light = mix(light, .7, spot * .8);
  } else if (vKind.x < 1.5) {
    float fibre = noise(vec2(v * 20. + own, u * 6.));
    light = .2 + .6 * rim + .3 * fibre * fibre;
    col = mix(mix(vec3(.30, .52, .36), vec3(.16, .36, .24), rim), mix(vec3(.42, .68, .50), vec3(.86, .96, .88), rim), uDark);
  } else if (abs(vKind.x - 3.) > .5) {
    light = .5 + .5 * rim;
    col = mix(vec3(.62, .62, .30), vec3(.95, 1., .84), uDark);
  } else {
    light = .75 + .25 * noise(vUv * 30.);
    col = mix(vec3(.66, .26, .10), vec3(.98, .50, .26), uDark);
  }
  light = clamp(light, 0., 1.);
  // dark mode is partly additive, so petals glow through each other; light mode is like ink on film
  float a = mix(.16 + .72 * light, light, uDark) * cover;
  gl_FragColor = vec4(col * a, a * mix(1., .55, uDark));
}`;

/* The same surfaces in solid colour, one pixel per character: colour, and how heavy the character is */
const INK_FS = `precision highp float;
uniform float uDark;
varying vec2 vUv, vKind;
varying float vZ;
${NOISE}
void main() {
  float u = vUv.x, v = vUv.y, av = abs(v), ink;
  vec3 c;
  if (vKind.x < .5) {
    // ruby base, rose middle, blush tip, with a pale outline and dark veins
    c = mix(vec3(150., 18., 58.), vec3(232., 52., 118.), smoothstep(.2, .4, u));
    c = mix(c, vec3(255., 200., 224.), smoothstep(.7, .92, u));
    float edge = smoothstep(.7, .92, av);
    c = mix(c, vec3(255., 218., 234.), edge * .8);
    float vein = min(1., pow(abs(cos(v * 7.854)), 20.) * .8 + exp(-pow(v / .07, 2.)) * .9) * (1. - smoothstep(.72, .96, u)) * (1. - edge);
    c = mix(c, vec3(190., 12., 82.), vein * .85);
    // lime throat with a ray along each petal
    float lime = max(1. - smoothstep(.1, .24, u), .7 * exp(-pow(v / .2, 2.)) * (1. - smoothstep(.18, .46, u)));
    c = mix(c, vec3(150., 226., 40.), lime);
    ink = max(mix(mix(.8, .5, pow(u, 1.2)), .42, edge), vein);
    ink = mix(ink, .9, lime * .6);
    float freckle = .16 * exp(-pow((u - .34) / .16, 2.)) * exp(-pow(av / .5, 2.)) * (1. - vein);
    if (hash(floor(vec2(u * 60., v * 24.)) + vKind.y * 60.) < freckle) { c = vec3(135., 18., 52.); ink = 1.; }
  } else if (vKind.x < 1.5) {
    c = mix(vec3(34., 190., 90.), vec3(16., 117., 45.), u);
    ink = .9;
  } else if (vKind.x < 2.5) {
    c = mix(vec3(120., 205., 25.), vec3(245., 158., 11.), u);
    ink = .9;
  } else if (vKind.x < 3.5) {
    c = vec3(180., 60., 20.);
    ink = 1.;
  } else {
    c = vec3(101., 163., 13.);
    ink = .95;
  }
  float d = clamp((vZ * ${LILY_UNIT} + 1.4) / 2.8, 0., 1.);
  c = c / 255. * (.74 + .26 * d);
  c = mix(c, vec3(1., .80, .90), .28 * uDark);
  gl_FragColor = vec4(c, clamp(ink * (.6 + .4 * d), .08, 1.));
}`;

const LILY_DOTS = `${SWAY}
vec3 place(vec4 a) { return sway(a.xyz); }
vec3 tint(vec4 a, float tone) {
  if (a.w > 2.5) return mix(vec3(.80, .42, .20), vec3(1., .70, .45), uDark);
  if (a.w > .5) return mix(vec3(.36, .62, .43), vec3(.55, .80, .62), uDark);
  vec3 heart = mix(vec3(.70, .84, .36), vec3(.80, .92, .55), uDark);
  vec3 petal = mix(mix(vec3(.90, .36, .58), vec3(.97, .67, .79), tone), mix(vec3(.96, .36, .62), vec3(1., .84, .91), tone), uDark);
  return mix(heart, petal, smoothstep(.06, .2, tone));
}`;

export function makeLily({ gl, program, buffer, bind }: Gl): Actor {
  const lily = getLily();
  const lilyP = program(LILY_VS, LILY_FS);
  const meshB = buffer(lily.mesh);
  const inkP = program(LILY_VS, INK_FS);
  const frame = [-0.52, -0.27, 0.36, 0.42];
  let spin = -0.9, speed = 0, rot = rotation(0, 0, 0);

  return {
    pink: true,
    dots: LILY_DOTS,
    forming: lily.forming,
    clinging: lily.clinging,
    // sized so a full spin never touches the edges of its box
    boot: (w, h) => {
      const size = Math.min(h * 0.3, (w / 2 - 12) / 1.79);
      return [size * LILY_UNIT, h * 0.28 + 1.64 * size];
    },
    home: (w, h) => {
      const drop = w < 640 ? 0.14 : w < 1024 ? 0.3 : 0.46;
      const ideal = w < 640 ? Math.min(h / 3.2, w / 2.1) : w < 1024 ? Math.min(h / 2.85, w / 1.95) : Math.min(h / 2.28, w / 1.56);
      const size = Math.min(ideal, (w / 2 - 6) / 1.79, (h / 2 - 6) / (1.62 - drop));
      return [size * LILY_UNIT, h / 2 + drop * size];
    },
    frame,
    lens: { x: 0.16, y: -0.36, size: 0.56 },

    pose({ dt, reduced, dragging, dragX }) {
      // keeps turning, slower while the open side faces you; drag to spin it yourself
      if (dragging) {
        spin += dragX * 0.012;
        if (dt > 0) speed = speed * 0.7 + ((dragX * 0.012) / dt) * 0.3;
      } else {
        speed *= Math.exp(-dt * 3.5);
        spin += ((reduced ? 0 : 0.46 - 0.3 * Math.cos(spin)) + speed) * dt;
      }
      rot = rotation(spin, -0.38, 0);
      // the bloom leans one way, so its left petals rise and sink as it turns: the frame goes with them
      const side = Math.sin(spin);
      frame[0] = -0.52 + 0.1 * Math.max(0, side);
      frame[1] = -0.27 - (side > 0 ? 0.4 : 0.12) * side;
      const turn = Math.PI * 2;
      return { rot, lift: 0, angle: ((spin % turn) + turn) % turn };
    },

    uniforms() {},

    draw(shared) {
      shared(lilyP);
      bind(lilyP, meshB, VERTEX);
      const depth = ({ centre: c }: (typeof lily.parts)[number]) => rot[2] * c[0] + rot[5] * c[1] + rot[8] * c[2];
      for (const p of [...lily.parts].sort((a, b) => depth(a) - depth(b))) gl.drawArrays(gl.TRIANGLES, p.first, p.count);
    },

    drawInk(shared) {
      shared(inkP);
      gl.uniform1f(inkP.u("uFat"), 0.009);
      bind(inkP, meshB, VERTEX);
      gl.drawArrays(gl.TRIANGLES, 0, lily.mesh.length / 10);
    },

    decorate(ctx, fixed, lens, _at, dark) {
      const line = dark ? "255,236,243" : "150,38,86";
      ctx.font = "600 9px ui-monospace, Menlo, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const outline = ([l, t, w, h]: Box, name: string, dx: number, dy: number) => {
        // a second outline, slipped to one side, with the name on a tab
        const x = Math.round(l + w * dx) + 0.5, y = Math.round(t + h * dy) + 0.5;
        ctx.strokeStyle = `rgba(${line},.75)`;
        ctx.strokeRect(x, y, w, h);
        const tab = ctx.measureText(name).width + 12;
        ctx.fillStyle = `rgba(${line},.95)`;
        ctx.fillRect(x - 0.5, y - 14.5, tab, 14);
        ctx.fillStyle = dark ? "#2a0d1b" : "#fff";
        ctx.fillText(name, x + 5.5, y - 7);
        // small crosses on the picture's corners, and a target in the middle
        ctx.strokeStyle = `rgba(${line},.9)`;
        ctx.beginPath();
        for (const [cx, cy, s] of [[l, t, 5], [l + w, t, 5], [l, t + h, 5], [l + w, t + h, 5], [l + w / 2, t + h / 2, 5]]) {
          ctx.moveTo(cx - s, cy + 0.5); ctx.lineTo(cx + s, cy + 0.5);
          ctx.moveTo(cx + 0.5, cy - s); ctx.lineTo(cx + 0.5, cy + s);
        }
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(l + w / 2, t + h / 2, w * 0.15, 0, 7);
        ctx.stroke();
      };
      outline(fixed, "FLOWER", -0.24, 0.16);
      outline(lens, "LILIUM", 0.14, -0.14);
    },
  };
}
