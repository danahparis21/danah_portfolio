import { PROJECT } from "./glowShaders";

/* Folds the wing around the body in 3D, tips arriving late. */
const FOLD = `${PROJECT}
uniform float uPhase, uAmp;
vec3 foldWing(vec2 w, float side, float lower) {
  float late = .95 * max(w.x, 0.) + .35 * w.y + .3 * lower;
  float a = .07 + uAmp * pow(.5 + .5 * cos(uPhase - late), 1.5) * (1. - .1 * lower);
  return vec3(side * w.x * cos(a), w.y, w.x * sin(a));
}`;

const COLOR = `
uniform float uDark;
vec3 wingColor(float light) {
  vec3 a = mix(vec3(.60, .73, .91), vec3(.10, .20, .47), uDark);
  vec3 b = mix(vec3(.40, .55, .80), vec3(.29, .45, .80), uDark);
  vec3 c = mix(vec3(.22, .36, .62), vec3(.68, .77, .97), uDark);
  vec3 d = mix(vec3(.09, .17, .33), vec3(.97, .98, 1.), uDark);
  return light < .33 ? mix(a, b, light * 3.) : light < .66 ? mix(b, c, light * 3. - 1.) : mix(c, d, min(1., light * 3. - 2.));
}`;

export const WING_VS = `${FOLD}
attribute vec2 aPos;
uniform vec4 uRect;
uniform float uSide, uLower, uFlat;
varying vec2 vUv, vW;
void main() {
  vW = uRect.xy + aPos * uRect.zw;
  vUv = aPos;
  gl_Position = project(uFlat > .5 ? vec3(vW, 0.) : foldWing(vW, uSide, uLower));
}`;

export const WING_FS = `precision highp float;
uniform sampler2D uTex;
uniform float uLower, uFlat, uPhase, uSide;
varying vec2 vUv, vW;
${COLOR}
void main() {
  vec4 t = texture2D(uTex, vUv);
  if (uFlat > .5) {
    gl_FragColor = vec4(wingColor(.62 + .3 * t.a), 1.) * t.a * .92;
    return;
  }
  float light = uLower > .5 ? t.b : t.r;
  float cover = uLower > .5 ? t.a : t.g;
  vec3 col = wingColor(light);
  // thin-film shimmer: a little lilac, sea blue and peach that slides as the wing turns
  float film = atan(vW.y + .05, vW.x + .1) * 5. + length(vW) * 7. + cos(uPhase) * .9 + uSide * .5;
  float where = smoothstep(.3, .8, length(vW)) * smoothstep(.04, .3, light);
  col = mix(col, mix(vec3(.66, .58, .95), vec3(.45, .80, .93), .5 + .5 * sin(film)), where * .3);
  col = mix(col, vec3(.98, .72, .62), uLower * where * .5 * smoothstep(.55, 1., sin(film * .8 + 1.2)));
  // dark mode: partly additive, so overlapping wings glow through each other
  gl_FragColor = vec4(col * cover, cover * mix(.95, .62, uDark));
}`;

/** Dust on the wings: a = x, y, lower wing?, side */
export const WING_DOTS = `${FOLD}
${COLOR}
vec3 place(vec4 a) { return foldWing(a.xy, a.w, a.z); }
vec3 tint(vec4 a, float tone) { return wingColor(.3 + .7 * tone); }`;
