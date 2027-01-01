/* Shaders shared by the two hero subjects, the butterfly and the lily. */

export const NOISE = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}`;

/** Places a turned 3D point on the screen. y grows downward, z grows toward the viewer. */
export const PROJECT = `
precision highp float;
uniform mat3 uRot;
uniform vec2 uCenter, uScale;
uniform float uTime;
vec4 project(vec3 p) {
  p = uRot * p;
  float near = 3.3 / (3.3 - p.z);
  return vec4(uCenter + vec2(p.x, -p.y) * near * uScale, -p.z * .3, 1.);
}`;

/**
 * Fine dust. While starting up it swirls in from a wide, flat cloud and settles into the subject;
 * afterwards a little of it clings to the surface and drifts away.
 * `subject` must define place(a): a dot's 3D position, and tint(a, tone): its colour.
 */
export const dotsVS = (subject: string) => `${subject}
attribute vec4 aA, aB; // aB: tone, order, two random numbers
uniform vec2 uSize, uOrigin;
uniform float uDpr, uBoot, uForm, uRadius;
varying vec4 vCol;
void main() {
  vec3 p = place(aA);
  float r1 = aB.z, r2 = aB.w, a;
  if (uBoot > .5) {
    float k = clamp((uForm - aB.y * .55) / .45, 0., 1.);
    float away = pow(1. - k, 3.); // 1 = loose in the cloud, 0 = in place
    float ph = acos(2. * r2 - 1.), mag = .7 + 1.4 * fract(r1 * 91.7);
    vec3 j = vec3(sin(ph) * cos(r1 * 6.283), sin(ph) * sin(r1 * 6.283), cos(ph)) * mag;
    float th = (length(p.xz) > .0001 ? atan(p.z, p.x) : 0.) + away * (3.2 + j.z + uTime * .9);
    float r = length(p.xz) + away * (.2 + abs(j.x) * .75);
    p = vec3(cos(th) * r, mix(p.y, .1 + j.y * .15, away * .8) + sin(uTime * 2. + r1 * 90.) * .02 * away, sin(th) * r);
    gl_Position = project(p);
    // the ripple pushes the dust outward, and it is gone once the ring has passed
    vec2 from = vec2(gl_Position.x * .5 + .5, .5 - gl_Position.y * .5) * uSize - uOrigin;
    float passed = uRadius - length(from);
    vec2 push = normalize(from + .001) * (uRadius > 1. ? 34. * exp(-abs(passed) / 70.) : 0.);
    gl_Position.xy += push * vec2(2., -2.) / uSize;
    float glint = step(.985, r2);
    gl_PointSize = uDpr * mix(1.7, 2.5, glint);
    a = smoothstep(0., 1., clamp((uForm - r1 * .16) / .2, 0., 1.));
    a *= mix(.62 + .26 * k, .8 + .2 * sin(uTime * 5. + r1 * 90.), glint);
    if (uRadius > 1.) a *= 1. - smoothstep(-30., 50., passed);
  } else {
    float loose = step(.8, r1); // a fifth of the dust drifts away and falls
    float life = fract(uTime * (.05 + .07 * r2) + aB.y * 7.);
    p += loose * life * vec3(sign(p.x) * (.1 + .3 * r2), .12 + .5 * fract(r1 * 37.) * life, .25 * r2);
    p.xy += .006 * sin(uTime * .8 + vec2(r1, r2) * 40.);
    gl_Position = project(p);
    gl_PointSize = uDpr * (r2 > .94 ? 2.2 : 1.1);
    a = mix(.2 + .45 * r2, sin(life * 3.1416) * .8, loose);
  }
  vCol = vec4(tint(aA, aB.x), 1.) * a;
}`;

export const DOTS_FS = `precision highp float;
varying vec4 vCol;
void main() { gl_FragColor = vCol; }`;

export const POST_VS = `attribute vec2 aPos; varying vec2 vUv;
void main() { vUv = aPos; gl_Position = vec4(aPos * 2. - 1., 0., 1.); }`;

/* Final picture: film grain, the two frames, and the pixel ripple that opens the page. */
export const POST_FS = `precision highp float;
varying vec2 vUv;
uniform sampler2D uTex, uGlyphs, uInk;
uniform vec2 uSize, uOrigin, uCount, uFade;
uniform vec4 uBox[2];
uniform vec3 uPage, uRipple, uInkLow, uInkHigh;
uniform float uDpr, uTime, uDark, uShow, uCell, uCover, uRadius, uPink, uText;
${NOISE}
vec4 scene(vec2 px) { return texture2D(uTex, vec2(px.x / uSize.x, 1. - px.y / uSize.y)); }
float level(vec4 s) { return mix(s.a * .9, max(s.r, max(s.g, s.b)), uDark); }

// the lily in characters, each in the colour of the petal behind it
vec4 written(vec2 px) {
  vec2 cell = vec2(uText, uText * 1.25), c = floor(px / cell), f = fract(px / cell);
  vec4 s = texture2D(uInk, vec2(c.x + .5, uCount.y - c.y - .5) / uCount);
  if (s.a < .02) return vec4(0.);
  float n = clamp(floor(s.a * 14.) - step(.92, hash(c + floor(uTime * 4.))), 0., 13.);
  vec2 e = .25 / (cell * uDpr);
  float g = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 q = clamp(f + e * vec2(i < 2 ? -1. : 1., i == 0 || i == 2 ? -1. : 1.), .01, .99);
    g += texture2D(uGlyphs, vec2((n + q.x) / 14., 1. - q.y)).a * .25;
  }
  return vec4(s.rgb, 1.) * min(1., g * 1.15);
}

// the lily's first frame: the same petals seen through warped pink glass, colours splitting at the edges
vec4 glass(vec2 px) {
  vec2 warp = vec2(noise(px * .022 + uTime * .12), noise(px * .022 + 40. - uTime * .1)) - .5;
  vec2 at = px + warp * 34.;
  vec2 split = warp * 9. + vec2(1.6, 0.);
  vec3 l = vec3(level(scene(at - split)), level(scene(at)), level(scene(at + split)));
  float band = .5 + .5 * sin(l.g * 9. + warp.x * 7.);
  vec3 low = mix(vec3(1., .82, .895), vec3(.20, .04, .115), uDark);
  vec3 mid = mix(vec3(.98, .58, .75), vec3(.93, .36, .60), uDark);
  vec3 top = mix(vec3(.80, .16, .44), vec3(1., .90, .945), uDark);
  vec3 t = smoothstep(0., 1.15, pow(l, vec3(.75)) * (.8 + .35 * band));
  vec3 c = mix(mix(low, mid, min(t * 2., 1.)), top, max(t * 2. - 1., 0.));
  // keep it mostly pink, with only the edges splitting into other colours
  vec3 pure = mix(mix(low, mid, min(t.g * 2., 1.)), top, max(t.g * 2. - 1., 0.));
  return vec4(mix(c, pure, .5), 1.) * .96;
}
void main() {
  vec2 px = vec2(vUv.x, 1. - vUv.y) * uSize;
  vec4 o = texture2D(uTex, vUv);
  float grain = hash(floor(px * uDpr) + floor(uTime * 10.) * 7.1) - .5;
  float fade = 1. - smoothstep(uFade.x, uFade.y, px.y);
  if (uPink > .5) o = written(px) * fade;
  else o.rgb *= 1. + grain * .36;

  for (int i = 0; i < 2; i++) {
    vec4 b = uBox[i];
    vec2 q = px - b.xy;
    if (uShow <= 0. || q.x < 0. || q.y < 0. || q.x > b.z || q.y > b.w) continue;
    if (i == 0 && uPink > .5) {
      vec4 g = glass(px);
      g.rgb *= 1. + grain * mix(.1, .22, uDark);
      o = mix(o, g, uShow);
      continue;
    }
    if (uPink > .5) { // the other way round: the real flower, where everything else is text
      vec4 real = scene(px) * fade, spill = vec4(0.);
      for (int j = 0; j < 10; j++) { // soft light spilling off the petals
        float a = float(j) * 2.4;
        spill += scene(px + vec2(cos(a), sin(a)) * (4. + 2.6 * float(j)));
      }
      real += spill * vec4(.017, .010, .014, .006) * uDark;
      real.rgb *= 1. + grain * .3;
      vec4 behind = vec4(mix(vec3(1., .965, .98), vec3(.11, .03, .07), uDark), 1.) * .88;
      o = mix(o, real + behind * (1. - min(1., real.a)), uShow);
      continue;
    }
    vec2 cell = vec2(uCell, uCell * 1.3);
    vec2 c = floor(q / cell);
    float l = level(scene(b.xy + (c + .5) * cell));
    float n = clamp(floor(l * 15.) - step(.9, hash(c + floor(uTime * 4.))), 0., 13.);
    vec2 f = fract(q / cell);
    float g = texture2D(uGlyphs, vec2((n + f.x) / 14., 1. - f.y)).a * step(.06, l);
    vec4 back = vec4(mix(mix(uPage, vec3(1.), .4), uPage, uDark), 1.) * .6;
    o = mix(o, back * (1. - g) + vec4(mix(uInkLow, uInkHigh, min(1., l * 1.15)), 1.) * g, uShow);
  }

  if (uCover > 0.) {
    // the ripple: one shade, drawn in pixels that grow and shrink, with the page already visible behind it
    float size = 6.;
    vec2 c = floor(px / size), mid = (c + .5) * size, f = abs(fract(px / size) - .5);
    float r = max(f.x, f.y), h = hash(c);
    float band = 90. + uRadius * .28;
    float k = length(mid - uOrigin) - uRadius + 70. * (noise(mid * .012 + uTime) - .5);
    float stay = smoothstep(-band, 0., k);
    float glow = uRadius > 1. ? (k > 0. ? exp(-k / (40. + uRadius * .16)) : stay) : 0.;
    float v = glow * (.5 + .7 * noise(mid * .0045 + uTime * .25)) * (.7 + .5 * h);
    vec3 cover = mix(uPage, uRipple, step(r, .5 * min(1., v)) * step(.04, v));
    if (h < stay) o = vec4(cover, 1.);
  }
  gl_FragColor = o;
}`;
