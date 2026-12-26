"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { CONTACT_KEYS, type ContactKey } from "./contacts";
import { getEffectiveVolume } from "@/utils/sound";

/* links come from your contacts file, matched by id/label */
const find = (re: RegExp) => CONTACT_KEYS.find((k) => re.test(`${k.id} ${k.label}`.toLowerCase()));
const mail = find(/mail/);

type Def = {
  id: string; cap: string; glyph: string; x: number; z: number; w?: number; h: number;
  color: string; ink: string; rate: number; data?: ContactKey; title: string; text: string; action?: string;
};

const bare = (href?: string) => href?.replace(/^(mailto|tel):/, "").split("?")[0] ?? "";

const KEYS: Def[] = [
  { id: "email", cap: "EMAIL", glyph: "@", x: -1.68, z: -0.6, h: 0.42, color: "#fbf7f5", ink: "#b47690", rate: 1, data: mail, title: "Email me", text: bare(mail?.href), action: "Write an email" },
  { id: "linkedin", cap: "LINKEDIN", glyph: "in", x: -0.56, z: -0.6, h: 0.5, color: "#fbd3e0", ink: "#b47690", rate: 0.92, data: find(/linked/), title: "Mica Danah Paris", text: "Let's connect professionally.", action: "Open LinkedIn" },
  { id: "github", cap: "GITHUB", glyph: "</>", x: 0.56, z: -0.6, h: 0.42, color: "#fdeaf1", ink: "#b47690", rate: 1.08, data: find(/git/), title: "@danahparis21", text: "See what I've been building.", action: "Open GitHub" },
  { id: "heart", cap: "", glyph: "", x: 1.68, z: -0.6, h: 0.48, color: "#ffc9da", ink: "#b47690", rate: 1.3, data: find(/asmr|heart/), title: "Spam button", text: "" },
  { id: "resume", cap: "RESUME", glyph: "CV", x: -1.68, z: 0.6, h: 0.46, color: "#f6c0d2", ink: "#b47690", rate: 0.86, data: find(/resume|cv/), title: "My resume", text: "A quick look at my work.", action: "Download" },
  { id: "call", cap: "CALL", glyph: "✆", x: -0.56, z: 0.6, h: 0.4, color: "#fbf7f5", ink: "#b47690", rate: 1.15, data: find(/call|tel|phone/), title: "Call me", text: bare(find(/call|tel|phone/)?.href), action: "Call now" },
  { id: "hire", cap: "", glyph: "Let's work together", x: 1.12, z: 0.6, w: 2.12, h: 0.55, color: "#f59dbc", ink: "#b47690", rate: 0.75, data: mail, title: "Let's work together!", text: bare(mail?.href), action: "Email me" },
];

const sounds: Record<string, HTMLAudioElement> = {};
let hoverTimer: ReturnType<typeof setTimeout> | undefined;
function play(src: string, volume: number, rate = 1) {
  const v = volume * getEffectiveVolume();
  if (!v) return;
  const a = (sounds[src] ??= new Audio(`/assets/sounds/${src}.mp3`));
  a.preservesPitch = false;
  a.playbackRate = rate;
  a.volume = Math.min(1, v);
  a.currentTime = 0;
  a.play().catch(() => { });
}

/* tapered, rounded keycap */
function capGeometry(w: number, h: number, d: number) {
  const g = new RoundedBoxGeometry(w, h, d, 5, 0.12);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / h + 0.5;
    p.setX(i, p.getX(i) * (1 - (0.18 / w) * t));
    p.setZ(i, p.getZ(i) * (1 - (0.18 / d) * t));
  }
  return g;
}

function labelTexture(k: Def, w: number) {
  const c = document.createElement("canvas");
  c.width = Math.round(256 * w);
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = k.ink;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `700 ${k.id === "hire" ? 52 : 100}px system-ui, sans-serif`;
  g.fillText(k.glyph, c.width / 2, k.cap ? 108 : 128, c.width - 30);
  g.font = "600 30px system-ui, sans-serif";
  g.fillText(k.cap, c.width / 2, 204);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const heartShape = new THREE.Shape()
  .moveTo(0, -0.2)
  .bezierCurveTo(-0.36, 0.02, -0.2, 0.3, 0, 0.11)
  .bezierCurveTo(0.2, 0.3, 0.36, 0.02, 0, -0.2);

function Key({ k, active, reduced, onPress }: { k: Def; active: boolean; reduced: boolean; onPress: (k: Def) => void }) {
  const ref = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const s = useRef({ v: 0, hover: false, until: 0 });
  const w = k.w ?? 1;
  const geo = useMemo(() => capGeometry(w, k.h, 1), [w, k.h]);
  const tex = useMemo(() => labelTexture(k, w), [k, w]);
  const glass = k.id === "heart";

  useFrame(({ clock }, delta) => {
    const g = ref.current;
    if (!g) return;
    const dt = Math.min(delta, 1 / 30);
    const st = s.current;
    const target = clock.elapsedTime < st.until ? -0.2 : st.hover ? -0.07 : 0;
    st.v += ((target - g.position.y) * 420 - st.v * (reduced ? 42 : 19)) * dt;
    g.position.y += st.v * dt;
    if (mat.current) mat.current.emissiveIntensity = THREE.MathUtils.damp(mat.current.emissiveIntensity, active ? 0.08 : st.hover ? 0.05 : 0, 10, dt);
  });
  const clock = useThree((state) => state.clock);

  return (
    <group position={[k.x, 0, k.z]}>
      {/* socket: reads as shadow and separation */}
      <RoundedBox args={[w + 0.08, 0.03, 1.08]} radius={0.012} position-y={0.3}>
        <meshStandardMaterial color="#e6b3c4" roughness={0.9} />
      </RoundedBox>
      <group
        ref={ref}
        onPointerOver={(e) => {
          e.stopPropagation();
          s.current.hover = true;
          document.body.style.cursor = "pointer";
          play("hover-keyboard", 0.3, k.rate);
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(() => sounds["hover-keyboard"]?.pause(), 220);
        }}
        onPointerOut={() => {
          s.current.hover = false;
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          s.current.until = clock.elapsedTime + 0.12;
          onPress(k);
        }}
      >
        <group position-y={0.32 + k.h / 2}>
          <mesh geometry={geo}>
            <meshPhysicalMaterial ref={mat} color={k.color} emissive="#ff6fa3" emissiveIntensity={0}
              roughness={glass ? 0.05 : 0.2} clearcoat={1} clearcoatRoughness={0.05}
              transparent={glass} opacity={glass ? 0.5 : 1} depthWrite={!glass} />
          </mesh>
          {glass && (
            <mesh rotation-x={-Math.PI / 2} position-y={k.h / 2 + 0.01} scale={1.3}>
              <extrudeGeometry args={[heartShape, { depth: 0.04, bevelSize: 0.02, bevelThickness: 0.02 }]} />
              <meshPhysicalMaterial color="#ffffff" roughness={0.15} clearcoat={1} />
            </mesh>
          )}
          <mesh position-y={k.h / 2 + (glass ? 0.002 : 0.004)} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[w - 0.24, 0.76]} />
            <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function openLink(k: Def | null) {
  const d = k?.data;
  if (!k?.action || !d?.href) return;
  const a = document.createElement("a");
  a.href = d.href;
  if (d.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  if (d.download) a.download = d.download;
  a.click();
}

function Actions({ k }: { k: Def | null }) {
  const d = k?.data;
  if (!k?.action || !d?.href) return null;
  return (
    <div className="flex justify-center gap-2 text-xs font-bold">
      {k.id === "resume" && (
        <a href={d.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[#e8789f] px-4 py-2 text-[#a02d5c]">View</a>
      )}
      <a href={d.href} download={d.download || undefined} target={d.external ? "_blank" : undefined} rel="noopener noreferrer"
        className="rounded-full bg-[#e8789f] px-4 py-2 text-white">{k.action}</a>
    </div>
  );
}

function screenTexture(k: Def | null) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff0f5";
  g.fillRect(0, 0, 1024, 512);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#a25c7a";
  g.font = "700 64px ui-monospace, Menlo, monospace";
  g.fillText(k ? k.title : "hello, visitor ♡", 512, 180, 940);
  g.font = "500 44px ui-monospace, Menlo, monospace";
  g.fillText(k ? k.text : "Press a key to say hi.", 512, 280, 940);
  if (k?.action && k.data?.href) {
    g.fillStyle = "#cc7798";
    g.font = "700 36px ui-monospace, Menlo, monospace";
    g.fillText(`[ ${k.action} ]`, 512, 400, 940);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function MonitorScreen({ k }: { k: Def | null }) {
  const tex = useMemo(() => screenTexture(k), [k]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position-z={0.225} onClick={(e) => { e.stopPropagation(); openLink(k); }}>
      <planeGeometry args={[2.88, 1.44]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function Scene({ active, compact, reduced, onPress }: { active: Def | null; compact: boolean; reduced: boolean; onPress: (k: Def) => void }) {
  const rig = useRef<THREE.Group>(null);
  const kick = useRef({ y: 0, v: 0 });
  const { camera, size } = useThree();

  useEffect(() => {
    const dist = Math.max(compact ? 6.6 : 9.4, 9.4 / (size.width / size.height));
    const ty = compact ? 0 : 0.7, tz = compact ? 0 : -0.6;
    camera.position.set(0, ty + dist * (compact ? 0.82 : 0.6), tz + dist * (compact ? 0.58 : 0.8));
    camera.lookAt(0, ty, tz);
  }, [camera, size, compact]);

  useFrame(({ pointer }, delta) => {
    const g = rig.current;
    if (!g) return;
    const dt = Math.min(delta, 1 / 30);
    const q = kick.current;
    q.v += (-q.y * 300 - q.v * 14) * dt;
    q.y += q.v * dt;
    g.position.y = q.y;
    if (reduced) return;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.y * 0.04, 4, dt);
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, pointer.x * 0.1 + (compact ? 0 : -0.18), 4, dt);
  });

  return (
    <group ref={rig} rotation-y={compact ? 0 : -0.18}>
      <RoundedBox args={[4.8, 0.56, 2.7]} radius={0.26} smoothness={6}>
        <meshPhysicalMaterial color="#fad6e1" roughness={0.16} clearcoat={1} clearcoatRoughness={0.04} />
      </RoundedBox>
      <RoundedBox args={[4.55, 0.08, 2.45]} radius={0.035} position-y={0.255}>
        <meshPhysicalMaterial color="#f5c9d8" roughness={0.55} />
      </RoundedBox>
      {/* little status light */}
      <mesh position={[-2, 0, 1.36]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color={active ? "#ff2f7d" : "#ffffff"} />
      </mesh>
      {KEYS.map((k) => (
        <Key key={k.id} k={k} reduced={reduced} active={active?.id === k.id}
          onPress={(key) => { if (!reduced) kick.current.v -= 0.7; onPress(key); }} />
      ))}
      {!compact && (
        <group position={[0, 1.2, -2.15]} rotation-x={-0.42}>
          <RoundedBox args={[3.2, 1.72, 0.42]} radius={0.18} smoothness={5}>
            <meshPhysicalMaterial color="#fde5ed" roughness={0.18} clearcoat={1} />
          </RoundedBox>
          <MonitorScreen k={active} />
          <mesh position={[0, -1.05, -0.05]}>
            <cylinderGeometry args={[0.16, 0.34, 0.45, 24]} />
            <meshPhysicalMaterial color="#f6c0d2" roughness={0.25} clearcoat={1} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function ContactNumpad() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Def | null>(null);
  const [inView, setInView] = useState(false);
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)");
    const sync = () => setCompact(narrow.matches);
    sync();
    narrow.addEventListener("change", sync);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "120px" });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      io.disconnect();
      narrow.removeEventListener("change", sync);
      document.body.style.cursor = "auto";
    };
  }, []);

  const press = (k: Def) => {
    setActive(k);
    play("keyboard-click", 0.6, k.rate);
  };

  return (
    <section ref={sectionRef} id="contact" className="relative scroll-mt-12 overflow-hidden bg-white py-16 sm:py-24 lg:pt-8">
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 62%, rgba(255,190,214,.45), transparent 55%)" }} />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
        <div className="space-y-5 text-center lg:col-span-5 lg:self-start lg:pt-10 lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-pink-400" /> Get in Touch
          </span>
          <h2 className="text-5xl font-extrabold leading-[0.98] tracking-tight text-slate-900 sm:text-7xl lg:text-[clamp(5rem,8.2vw,7.5rem)]">
            Let&apos;s <span className="ct-grad bg-gradient-to-br from-slate-950 via-[#4a1236] to-[#f0568f] bg-clip-text text-transparent">Connect!</span>
          </h2>
          <p className="mx-auto max-w-lg text-base text-slate-500 sm:text-2xl lg:mx-0">
            I&apos;d love to hear from you and am excited to collaborate. Press a key to see my links, number or email.
          </p>
        </div>


        <div className="min-w-0 lg:col-span-7">
          <div className="relative h-[340px] w-full md:h-[620px]">
            <Canvas frameloop={inView ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 32 }} gl={{ antialias: true, alpha: true }}>
              <ambientLight intensity={0.6} />
              <directionalLight position={[3, 8, 5]} intensity={1.3} />
              <Environment resolution={256} frames={1}>
                <Lightformer intensity={3} position={[0, 6, 2]} rotation-x={Math.PI / 2} scale={[10, 6, 1]} />
                <Lightformer intensity={1.6} color="#ffc2d8" position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer intensity={1.2} color="#e6ecff" position={[6, 2, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
              </Environment>
              <Scene active={active} compact={compact} reduced={reduced} onPress={press} />
              <ContactShadows frames={1} position={[0, -0.42, 0]} opacity={0.22} scale={9} blur={3.2} far={2} color="#b0607e" />
            </Canvas>
          </div>

          {/* current info (read aloud by screen readers; visible on phones) and its buttons */}
          <div aria-live="polite" className="mb-4 flex min-h-[72px] flex-col items-center justify-center gap-2 text-center">
            <p className={compact ? "text-sm text-slate-700" : "sr-only"}>{active ? [active.title, active.text].filter(Boolean).join(" · ") : "Press a key to say hi."}</p>
            <Actions k={active} />
          </div>

          <div className="flex flex-col items-center gap-2 text-xs font-semibold text-slate-700">
            {KEYS.map((k) => (
              <button key={k.id} type="button" onClick={() => press(k)} aria-pressed={active?.id === k.id}
                className="sr-only rounded-full border border-pink-200 focus:not-sr-only focus:px-3 focus:py-1.5">
                {k.id === "hire" ? k.glyph : k.id === "heart" ? "Spam button" : k.cap}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}