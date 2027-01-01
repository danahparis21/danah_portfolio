"use client";

import React, { useEffect, useRef } from "react";
import { DOTS_FS, dotsVS, POST_FS, POST_VS } from "./glowShaders";
import { smooth } from "./butterflyWing";
import { makeButterfly } from "./butterfly";
import { makeLily } from "./lily";
import type { BootPhase } from "./BootSplash";

const RAMP = ".:+*x7S8WoW%#@";

/** Startup timing: dust gathers into the subject, then a ripple opens the page. */
export const GLOW_BOOT = { load: 2600, move: 1700 };

export type Program = { p: WebGLProgram; u: (name: string) => WebGLUniformLocation | null };
export type Box = number[]; // left, top, width, height in pixels

export function makeGl(gl: WebGLRenderingContext) {
  const program = (vs: string, fs: string): Program => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      const logs = gl.getAttachedShaders(p)!.map((s) => gl.getShaderInfoLog(s)).join("\n");
      throw new Error(`Hero shader: ${gl.getProgramInfoLog(p)}\n${logs}`);
    }
    const at: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (name) => (at[name] ??= gl.getUniformLocation(p, name)) };
  };
  const texture = (unit: number) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    return t;
  };
  const buffer = (data: Float32Array) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return b;
  };
  /** Points a program at a buffer: [name, size] pairs, packed one after another */
  const bind = ({ p }: Program, b: WebGLBuffer | null, parts: [string, number][]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    const stride = parts.reduce((n, [, size]) => n + size, 0);
    let offset = 0;
    for (const [name, size] of parts) {
      const l = gl.getAttribLocation(p, name);
      if (l >= 0) {
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, offset * 4);
      }
      offset += size;
    }
  };
  return { gl, program, texture, buffer, bind };
}
export type Gl = ReturnType<typeof makeGl>;

/** Rotation of the whole subject: turn, lean and roll, as a column-major 3x3 */
export function rotation(yaw: number, pitch: number, roll: number) {
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
  return [
    cr * cy - sr * sp * sy, sr * cy + cr * sp * sy, -cp * sy,
    -sr * cp, cr * cp, sp,
    cr * sy + sr * sp * cy, sr * sy - cr * sp * cy, cp * cy,
  ];
}

export interface View {
  time: number;
  dt: number;
  dark: boolean;
  loading: boolean;
  reduced: boolean;
  /** pointer over the subject, in subject units from its centre */
  over: boolean;
  mx: number;
  my: number;
  tapped: boolean;
  dragging: boolean;
  /** pixels dragged sideways since the last frame */
  dragX: number;
}

/** What makes the butterfly a butterfly and the lily a lily; everything else is shared. */
export interface Actor {
  pink: boolean;
  /** GLSL with place() and tint(), plus the dust itself: 8 numbers per dot */
  dots: string;
  forming: Float32Array;
  clinging: Float32Array;
  /** size and centre on the startup screen, and inside its box in the hero */
  boot: (w: number, h: number) => [size: number, y: number];
  home: (w: number, h: number) => [size: number, y: number];
  /** the fixed frame (x, y, w, h) and the one that follows the pointer, in subject units */
  frame: number[];
  lens: { x: number; y: number; size: number };
  pose: (v: View) => { rot: number[]; lift: number; angle: number };
  /** uniforms its own shaders need, also set for the dust */
  uniforms: (u: Program["u"]) => void;
  draw: (shared: (p: Program) => void, v: View) => void;
  /** if set, the subject is shown in text, and `draw` only inside the frames */
  drawInk?: (shared: (p: Program) => void) => void;
  decorate: (ctx: CanvasRenderingContext2D, fixed: Box, lens: Box, at: (x: number, y: number, w: number, h: number) => Box, dark: boolean) => void;
}

/**
 * The hero's living subject: the blue butterfly, or the star lily in Pink Mode. Drawn in 3D on the
 * graphics card. On startup it gathers out of dust, then sends a ripple across the screen.
 */
export const GlowSubject: React.FC<{
  kind: "butterfly" | "lily";
  play: boolean;
  intro: BootPhase;
  /** called once the graphics are loaded, so the startup never runs ahead of the picture */
  onReady: () => void;
  angleLabelRef: React.RefObject<HTMLSpanElement | null>;
  statusRef: React.RefObject<HTMLSpanElement | null>;
}> = ({ kind, play, intro, onReady, angleLabelRef, statusRef }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ play, intro, onReady });
  useEffect(() => {
    state.current = { play, intro, onReady };
  }, [play, intro, onReady]);

  useEffect(() => {
    const wrap = wrapRef.current!, canvas = canvasRef.current!, lines = linesRef.current!;
    const ctx = lines.getContext("2d")!;
    const context = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!context) return state.current.onReady(); // no graphics support: the rest of the hero still works
    const gl = context;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- set up ---- */
    const kit = makeGl(gl);
    let actor: Actor, dotsP: Program, postP: Program;
    try {
      actor = (kind === "lily" ? makeLily : makeButterfly)(kit);
      dotsP = kit.program(dotsVS(actor.dots), DOTS_FS);
      postP = kit.program(POST_VS, POST_FS);
    } catch (e) {
      console.error(e); // a graphics card that refuses the shaders must not take the page down
      return state.current.onReady();
    }
    const formingB = kit.buffer(actor.forming), clingingB = kit.buffer(actor.clinging);
    const screenB = kit.buffer(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]));

    kit.texture(2); // the characters, side by side
    const atlas = document.createElement("canvas");
    atlas.width = RAMP.length * 32;
    atlas.height = 42;
    const ag = atlas.getContext("2d")!;
    ag.font = "700 40px ui-monospace, Menlo, monospace";
    ag.textAlign = "center";
    ag.textBaseline = "middle";
    ag.fillStyle = "#fff";
    Array.from(RAMP).forEach((ch, i) => ag.fillText(ch, i * 32 + 16, 22));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const sceneTex = kit.texture(3);
    const fbo = gl.createFramebuffer();
    // one pixel per character, for a subject that is drawn in text
    const inkTex = kit.texture(4);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    const inkFbo = gl.createFramebuffer(), inkDepth = gl.createRenderbuffer();
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let w = 0, h = 0, dpr = 1, cw = 5, cols = 1, rows = 1;
    const resize = () => {
      const nw = wrap.offsetWidth, nh = wrap.offsetHeight;
      const nd = Math.min(window.devicePixelRatio || 1, state.current.intro === "done" ? 2 : 1.5);
      if (nw === w && nh === h && nd === dpr) return;
      w = nw; h = nh; dpr = nd;
      for (const c of [canvas, lines]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      }
      gl.activeTexture(gl.TEXTURE3);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
      if (!actor.drawInk) return;
      cw = w < 520 ? 4 : w < 1024 ? 4.5 : 5;
      cols = Math.ceil(w / cw);
      rows = Math.ceil(h / (cw * 1.25));
      gl.activeTexture(gl.TEXTURE4);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, inkFbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, inkTex, 0);
      gl.bindRenderbuffer(gl.RENDERBUFFER, inkDepth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, cols, rows);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, inkDepth);
    };

    /* ---- pointer ---- */
    const pointer = { x: 0, y: 0, on: false, tapped: false, dragging: false, dragX: 0 };
    const lens = { x: actor.lens.x, y: actor.lens.y };
    const move = (e: PointerEvent) => {
      const r = lines.getBoundingClientRect();
      const x = e.clientX - r.left;
      if (pointer.dragging) pointer.dragX += x - pointer.x;
      pointer.x = x;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
    };
    const down = (e: PointerEvent) => {
      move(e);
      pointer.tapped = pointer.dragging = true;
      lines.setPointerCapture(e.pointerId);
    };
    const up = () => { pointer.dragging = false; };
    const leave = () => { pointer.on = pointer.dragging = false; };
    lines.addEventListener("pointermove", move);
    lines.addEventListener("pointerdown", down);
    lines.addEventListener("pointerup", up);
    lines.addEventListener("pointerleave", leave);
    lines.addEventListener("pointercancel", leave);

    const setStatus = (text: string, online: boolean) => {
      const el = statusRef.current;
      if (!el) return;
      if (el.textContent !== text) el.textContent = text;
      el.style.color = online ? "rgb(var(--pink-600))" : "";
    };

    let raf = 0, last = performance.now(), formT0 = -1, moveT0 = -1, frameNo = 0, warm = false;
    let page = [0, 0, 0], pageDark: boolean | null = null;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      resize();
      const { intro: phase, play: playing } = state.current;
      const time = reduced ? 0 : (now / 1000) % 1000;
      const dark = document.documentElement.classList.contains("dark");
      const full = phase !== "done";
      const loading = phase === "wait" || phase === "load";
      if (dark !== pageDark) {
        pageDark = dark;
        page = getComputedStyle(document.documentElement).getPropertyValue("--base").trim().split(/\s+/).map((v) => +v / 255);
      }

      /* ---- startup ---- */
      if (formT0 < 0 && playing) formT0 = now;
      const form = reduced || !loading ? 1 : playing ? Math.min(1, (now - formT0) / GLOW_BOOT.load) : 0;
      if (phase === "move" && moveT0 < 0) moveT0 = now;
      const burst = full ? (moveT0 < 0 ? 0 : Math.min(1, (now - moveT0) / GLOW_BOOT.move)) : 1;
      const travel = full ? smooth(0.3, 1, burst) : 1;
      const radius = Math.pow(burst, 1.5) * Math.hypot(w, h) * 1.05;
      if (!playing && !reduced) setStatus("STANDBY", false);
      else setStatus(form < 1 ? `FORMING ${String(Math.round(form * 100)).padStart(2, "0")}%` : "ONLINE", form === 1);

      const box = wrap.parentElement!.getBoundingClientRect();
      const at = wrap.getBoundingClientRect();
      const mix = (a: number, b: number) => a + (b - a) * travel;
      const [bootS, bootY] = actor.boot(w, h);
      const [homeS, homeY] = actor.home(box.width, box.height);
      const S = mix(bootS, homeS);
      const cx = mix(w / 2, box.left - at.left + box.width / 2);
      const restY = mix(bootY, box.top - at.top + homeY);

      /* ---- movement ---- */
      const mx = (pointer.x - cx) / S, my = (pointer.y - restY) / S;
      const over = !full && pointer.on && Math.abs(mx) < 1.05 && Math.abs(my) < 0.9;
      const view: View = { time, dt, dark, loading, reduced, over, mx, my, tapped: pointer.tapped, dragging: pointer.dragging, dragX: pointer.dragX };
      pointer.tapped = false;
      pointer.dragX = 0;
      const { rot, lift, angle } = actor.pose(view);
      const cy = restY + lift * S;

      /* ---- 3D scene into a texture ---- */
      const place = (fw: number, fh: number) => ({ p, u }: Program) => {
        gl.useProgram(p);
        gl.uniformMatrix3fv(u("uRot"), false, rot);
        gl.uniform2f(u("uCenter"), (cx / fw) * 2 - 1, 1 - (cy / fh) * 2);
        gl.uniform2f(u("uScale"), (S / fw) * 2, (S / fh) * 2);
        gl.uniform1f(u("uDark"), dark ? 1 : 0);
        gl.uniform1f(u("uTime"), time);
        actor.uniforms(u);
      };
      const shared = place(w, h);
      const dust = (b: WebGLBuffer | null, count: number, boot: number) => {
        shared(dotsP);
        kit.bind(dotsP, b, [["aA", 4], ["aB", 4]]);
        gl.uniform2f(dotsP.u("uSize"), w, h);
        gl.uniform2f(dotsP.u("uOrigin"), w / 2, h * 0.54);
        gl.uniform1f(dotsP.u("uDpr"), dpr);
        gl.uniform1f(dotsP.u("uBoot"), boot);
        gl.uniform1f(dotsP.u("uForm"), form);
        gl.uniform1f(dotsP.u("uRadius"), radius);
        gl.drawArrays(gl.POINTS, 0, count);
      };
      const small = S < 190;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      if (!loading || !warm) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
        gl.clear(gl.COLOR_BUFFER_BIT);
        actor.draw(shared, view);
        const count = actor.clinging.length / 8;
        dust(clingingB, small ? count >> 1 : count, 0);
        if (actor.drawInk) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, inkFbo);
          gl.viewport(0, 0, cols, rows);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
          gl.disable(gl.BLEND);
          gl.enable(gl.DEPTH_TEST);
          actor.drawInk(place(cols * cw, rows * cw * 1.25));
          gl.disable(gl.DEPTH_TEST);
          gl.enable(gl.BLEND);
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
      }

      /* ---- frames follow ---- */
      const show = full ? 0 : reduced ? 1 : smooth(0, 1, (now - Math.max(moveT0 + GLOW_BOOT.move, formT0)) / 1200);
      const follow = 1 - Math.exp(-dt * 9);
      lens.x += ((over ? mx : actor.lens.x) - lens.x) * follow;
      lens.y += ((over ? my : actor.lens.y) - lens.y) * follow;
      const rect = (x: number, y: number, fw: number, fh: number) =>
        [cx + (x - fw / 2) * S, restY + (y - fh / 2) * S, fw * S, fh * S].map(Math.round);
      const fixedBox = rect(actor.frame[0], actor.frame[1], actor.frame[2], actor.frame[3]);
      const lensBox = rect(lens.x, lens.y, actor.lens.size, actor.lens.size);

      /* ---- final picture ---- */
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(postP.p);
      kit.bind(postP, screenB, [["aPos", 2]]);
      const { u } = postP;
      const colour = (name: string, light: number[], night: number[]) => gl.uniform3fv(u(name), dark ? night : light);
      gl.uniform1i(u("uTex"), 3);
      gl.uniform1i(u("uGlyphs"), 2);
      gl.uniform1i(u("uInk"), 4);
      gl.uniform2f(u("uCount"), cols, rows);
      gl.uniform1f(u("uText"), cw);
      // the stem fades out near the bottom of its box
      gl.uniform2f(u("uFade"), mix(h * 1.5, box.top - at.top + box.height * 0.84), mix(h * 1.6, box.top - at.top + box.height * 0.99));
      gl.uniform2f(u("uSize"), w, h);
      gl.uniform2f(u("uOrigin"), w / 2, h * 0.54);
      gl.uniform4fv(u("uBox"), [...fixedBox, ...lensBox]);
      gl.uniform3fv(u("uPage"), page);
      if (actor.pink) {
        colour("uRipple", [0.96, 0.62, 0.76], [0.86, 0.4, 0.6]);
      } else {
        colour("uRipple", [0.52, 0.66, 0.89], [0.4, 0.55, 0.9]);
        colour("uInkLow", [0.62, 0.73, 0.88], [0.24, 0.38, 0.66]);
        colour("uInkHigh", [0.07, 0.15, 0.3], [1, 1, 1]);
      }
      gl.uniform1f(u("uPink"), actor.pink ? 1 : 0);
      gl.uniform1f(u("uDpr"), dpr);
      gl.uniform1f(u("uTime"), time % 100);
      gl.uniform1f(u("uDark"), dark ? 1 : 0);
      gl.uniform1f(u("uShow"), show);
      gl.uniform1f(u("uCell"), small ? 4.5 : 5.4);
      gl.uniform1f(u("uCover"), full ? 1 : 0);
      gl.uniform1f(u("uRadius"), radius);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (full && (playing || !warm)) dust(formingB, actor.forming.length / 8, 1);
      if (!warm) {
        // everything was drawn once (still invisible); reading a pixel waits until the card has really finished
        warm = true;
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        state.current.onReady();
      }

      /* ---- thin lines and labels ---- */
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (show > 0) {
        ctx.globalAlpha = show;
        ctx.lineWidth = 1;
        actor.decorate(ctx, fixedBox, lensBox, rect, dark);
        ctx.globalAlpha = 1;
      }

      if (angleLabelRef.current && ++frameNo % 6 === 0) {
        angleLabelRef.current.textContent = `${String(Math.round((angle * 180) / Math.PI)).padStart(3, "0")}°`;
      }
    };

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      lines.removeEventListener("pointermove", move);
      lines.removeEventListener("pointerdown", down);
      lines.removeEventListener("pointerup", up);
      lines.removeEventListener("pointerleave", leave);
      lines.removeEventListener("pointercancel", leave);
    };
  }, [kind, angleLabelRef, statusRef]);

  return (
    <div
      ref={wrapRef}
      // a little wider than its box, so the glow and a raised wing are never cut off
      className={intro === "done" ? "absolute -inset-x-[7%] -bottom-[3%] top-0" : "pointer-events-none fixed inset-0"}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={
          kind === "lily"
            ? "Slowly turning pink star lily drawn in text characters, with a frame that shows the real flower"
            : "Glowing blue butterfly opening and closing its wings, partly drawn in text characters"
        }
        className="absolute left-0 top-0 block"
      />
      <canvas
        ref={linesRef}
        aria-hidden
        className={`absolute left-0 top-0 block touch-pan-y ${kind === "lily" ? "cursor-grab active:cursor-grabbing" : "cursor-crosshair"}`}
      />
    </div>
  );
};
