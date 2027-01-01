import { BODY, getWings, paintBody, WING } from "./butterflyWing";
import { WING_DOTS, WING_FS, WING_VS } from "./butterflyShaders";
import { rotation, type Actor, type Box, type Gl } from "./GlowSubject";

const TAU = Math.PI * 2;
const GRID = 28; // wing mesh detail
const EMPTY_FRAME = [0.86, 0.62, 0.3, 0.3] as const;

export function makeButterfly({ gl, program, texture, buffer, bind }: Gl): Actor {
  const wings = getWings();
  const wingP = program(WING_VS, WING_FS);
  texture(0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, wings.width, wings.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, wings.data);
  texture(1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paintBody());

  const mesh: number[] = [];
  for (let y = 0; y < GRID; y++)
    for (let x = 0; x < GRID; x++)
      for (const [i, j] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) mesh.push((x + i) / GRID, (y + j) / GRID);
  const meshB = buffer(new Float32Array(mesh));

  let beat = 0, amp = 1.1, turn = 0, lean = 0, flutter = 0; // beat: 0 = wings closed, PI = wide open

  return {
    pink: false,
    dots: WING_DOTS,
    forming: wings.forming,
    clinging: wings.clinging,
    boot: (w, h) => [Math.min(h * 0.33, w * 0.42), h * 0.56],
    home: (w, h) => [Math.min(w * 0.44, h * 0.46), h * (w < 640 ? 0.55 : 0.5)],
    frame: [-0.46, 0.27, 0.48, 0.48],
    lens: { x: 0.52, y: -0.26, size: 0.56 },

    pose({ time, dt, loading, reduced, over, mx, my, tapped }) {
      /* wing beat: quick through the stroke, a pause while open, no two beats the same */
      if (tapped) flutter = 1;
      flutter = reduced ? 0 : Math.max(0, flutter - dt * 0.55);
      const open = 0.5 - 0.5 * Math.cos(beat);
      if (reduced) { beat = Math.PI; amp = 0.5; }
      else if (loading) beat = 2.5 + 0.35 * Math.sin(time * 1.6); // nearly open while the dust settles
      else {
        const before = beat % TAU;
        beat += dt * (3.9 - 3.3 * Math.pow(open, 5)) * (1 + flutter * 3.2);
        if (before < Math.PI && beat % TAU >= Math.PI) amp = flutter > 0.1 ? 1.15 : 0.55 + 0.7 * Math.random();
      }
      const closed = Math.pow(0.5 + 0.5 * Math.cos(beat - 0.3), 1.5) * amp;
      /* the body turns slowly, and a little toward the pointer */
      turn += ((over ? mx * 0.28 : 0) - turn) * (1 - Math.exp(-dt * 3));
      lean += ((over ? my * 0.16 : 0) - lean) * (1 - Math.exp(-dt * 3));
      return {
        rot: rotation(
          Math.sin(time * 0.43) * 0.26 + Math.sin(time * 0.19) * 0.12 + turn,
          -0.2 + Math.sin(time * 0.31) * 0.1 + lean,
          0.1 + Math.sin(time * 0.37 + 1) * 0.07,
        ),
        lift: Math.sin(time * 0.8) * 0.02 - closed * 0.045 - Math.sin(flutter * Math.PI) * 0.08,
        angle: closed,
      };
    },

    uniforms(u) {
      gl.uniform1f(u("uPhase"), beat);
      gl.uniform1f(u("uAmp"), amp);
    },

    draw(shared) {
      shared(wingP);
      const { u } = wingP;
      bind(wingP, meshB, [["aPos", 2]]);
      const part = (lower: number, side: number, flat = 0) => {
        const r = flat ? BODY : WING;
        gl.uniform4f(u("uRect"), r.x, r.y, r.w, r.h);
        gl.uniform1i(u("uTex"), flat);
        gl.uniform1f(u("uFlat"), flat);
        gl.uniform1f(u("uLower"), lower);
        gl.uniform1f(u("uSide"), side);
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);
      };
      part(1, -1); part(1, 1); part(0, -1); part(0, 1); part(0, 1, 1);
    },

    decorate(ctx, fixed, lens, at, dark) {
      const line = dark ? "190,206,244" : "52,84,136";
      ctx.font = "500 9px ui-monospace, Menlo, monospace";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      const frame = ([l, t, w, h]: Box, alpha: number) => {
        ctx.strokeStyle = `rgba(${line},${alpha})`;
        ctx.strokeRect(l + 0.5, t + 0.5, w, h);
        ctx.fillStyle = `rgba(${line},${alpha + 0.2})`;
        ctx.fillRect(l + w - 1, t - 1, 3, 3);
        ctx.fillRect(l - 1, t + h - 1, 3, 3);
        ctx.fillText(`${w} × ${h}`, l, t - 4);
      };
      const spare = at(...EMPTY_FRAME);
      frame(fixed, 0.7);
      frame(lens, 0.7);
      frame(spare, 0.3);
      // one thread joining the frames, corner to corner
      ctx.strokeStyle = `rgba(${line},.28)`;
      ctx.beginPath();
      ctx.moveTo(fixed[0] + fixed[2], fixed[1] + fixed[3]);
      ctx.lineTo(spare[0], spare[1] + spare[3]);
      ctx.moveTo(spare[0] + spare[2], spare[1]);
      ctx.lineTo(lens[0] + lens[2], lens[1] + lens[3]);
      ctx.stroke();
    },
  };
}
