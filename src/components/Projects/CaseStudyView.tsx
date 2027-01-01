"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowRight, Award, BadgeCheck, BookOpen, Camera, ChartColumn, Check, ClipboardList, Clock, Code2, CreditCard,
  Droplets, FlaskConical, Hand, MapPinned, Mountain, Layers, MessagesSquare, PenTool, RotateCcw, ScanFace, School, Server, ShoppingBag, Smartphone, Sparkles, Sun,
  Timer, TriangleAlert, Truck, UserRound, Users, Waypoints, X,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/data/portfolioData";
import { CASE_STUDIES, type CaseStudy, type IconName, type Shot, type Visual } from "@/data/caseStudies";

const ICONS: Record<IconName, LucideIcon> = {
  alert: TriangleAlert, card: CreditCard, clock: Clock, map: MapPinned, phone: Smartphone, sparkle: Sparkles, sun: Sun,
  truck: Truck, water: Droplets, award: Award, bag: ShoppingBag, book: BookOpen, camera: Camera, chart: ChartColumn, check: BadgeCheck, class: Users, code: Code2,
  design: PenTool, face: ScanFace, flask: FlaskConical, hand: Hand, levels: Layers, plan: ClipboardList, points: Waypoints,
  school: School, server: Server, talk: MessagesSquare, timer: Timer,
};

const Badge: React.FC<{ name: IconName }> = ({ name }) => {
  const Icon = ICONS[name];
  return <span className="cs-badge" aria-hidden><Icon className="h-[19px] w-[19px]" strokeWidth={1.9} /></span>;
};

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Scroll animations inside the window. `data-in` elements get `.in` once, the first
 * time they appear; `data-live` ones have `.live` only while visible, so looping
 * animations rest when nobody can see them.
 */
function useReveal(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) target.classList.add("in");
          if (target.hasAttribute("data-live")) target.classList.toggle("live", isIntersecting);
          else if (isIntersecting) io.unobserve(target);
        }),
      { root: el.closest(".pj-scroll"), rootMargin: "0px 0px -9% 0px", threshold: 0.12 }
    );
    el.querySelectorAll("[data-in]").forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [ref]);
}

const Section: React.FC<{ title: string; note?: string; children: React.ReactNode }> = ({ title, note, children }) => (
  <section className="cs-sec">
    <h4 data-in className="cs-up text-[22px] font-bold tracking-tight text-slate-900 sm:text-[25px]">{title}</h4>
    {note && <p data-in className="cs-up mt-1 text-[13.5px] text-slate-500">{note}</p>}
    <div className="mt-4">{children}</div>
  </section>
);

/* ------------------------------ drawings for the role boxes ------------------------------ */

// The 21 hand points MediaPipe finds, and the lines between them
const P = [
  [100, 184], [72, 168], [50, 144], [34, 122], [20, 104], [74, 106], [66, 74], [62, 51], [59, 30], [96, 99], [95, 63],
  [95, 38], [95, 15], [117, 104], [123, 71], [127, 48], [130, 27], [136, 116], [150, 91], [159, 74], [167, 57],
];
const FINGERS = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [0, 17, 18, 19, 20], [5, 9, 13, 17]];
const path = (ids: number[]) => "M" + ids.map((i) => P[i].join(" ")).join("L");

const HandPoints = () => (
  <svg viewBox="0 0 190 200" className="cs-hand" aria-hidden>
    <g className="cs-hand-skin">
      {FINGERS.slice(0, 5).map((f) => <path key={f.join()} d={path(f)} />)}
      <path d={path([0, 1, 5, 9, 13, 17, 0]) + "Z"} className="palm" />
    </g>
    {FINGERS.map((f, i) => <path key={f.join()} d={path(f)} pathLength={1} className="cs-hand-line" style={delay(i)} />)}
    {P.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 5.2 : 4} className="cs-hand-dot" style={delay(i)} />)}
  </svg>
);

const ServerStack = () => (
  <span className="cs-server" aria-hidden>
    {[0, 1, 2].map((i) => <span key={i} style={delay(i)}><i /><i /><b /></span>)}
  </span>
);

const ChatBubbles = () => (
  <span className="cs-chat" aria-hidden>
    <span style={delay(0)}><b /><b /></span>
    <span style={delay(1)}><i /><i /><i /></span>
  </span>
);

// Cheeks, forehead, nose and chin: where the face scan reads the skin
const SKIN = [[75, 48], [95, 42], [115, 48], [95, 62], [95, 86], [95, 104], [60, 100], [72, 108], [64, 118], [130, 100], [118, 108], [126, 118], [95, 156]];

const FaceScan = () => (
  <svg viewBox="0 0 190 200" className="cs-hand cs-face" aria-hidden>
    <path d="M95 16C58 16 40 44 41 84c1 46 26 96 54 96s53-50 54-96c1-40-17-68-54-68Z" className="cs-face-skin" />
    <g className="cs-face-line">
      <path d="M58 76q10-6 20 0M112 76q10-6 20 0M62 86q8-7 16 0q-8 6-16 0ZM112 86q8-7 16 0q-8 6-16 0Z" />
      <path d="M95 88v22q-7 3-9 0M95 113q7 1 9-3" />
      <path d="M76 134q10-8 19-4q9-4 19 4q-19 14-38 0Z" />
    </g>
    {SKIN.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} className="cs-hand-dot" style={delay(i * 1.5)} />)}
    <path d="M22 44V22h22M146 22h22v22M168 156v22h-22M44 178H22v-22" className="cs-face-corner" />
    <rect x="28" y="28" width="134" height="3" rx="1.5" className="cs-face-scan" />
  </svg>
);

const Lips = () => (
  <span className="cs-lips" aria-hidden>
    <svg viewBox="0 0 100 50">
      <path d="M3 23C20 12 32 3 41 4c4 0 7 3 9 4c2-1 5-4 9-4c9-1 21 8 38 19C80 41 65 47 50 47S20 41 3 23Z" />
      <path d="M8 23q20-3 34-1q8 2 16 0q14-2 34 1q-20 5-42 5T8 23Z" className="gap" />
      <path d="M36 38q14 4 28 0" className="shine" />
    </svg>
    <span><i /><i /><i /><i /></span>
  </span>
);

const TRAIL = "M18 168C40 150 34 122 62 118s38 14 58-8 4-44 34-52 40-10 58-34";
const TrailMap = () => (
  <svg viewBox="0 0 230 190" className="cs-hand cs-art" aria-hidden>
    <path d="M8 178 62 96l24 30 42-82 34 56 20-26 42 104Z" className="soft" />
    <circle cx="120" cy="110" r="24" className="heat" />
    <circle cx="62" cy="118" r="15" className="heat two" />
    <path d={TRAIL} className="track" />
    <path d={TRAIL} pathLength={1} className="cs-hand-line" />
    <circle r="7" className="walker"><animateMotion dur="7s" repeatCount="indefinite" path={TRAIL} /></circle>
    <path d="M212 24V4l17 6-17 7" className="flag" />
  </svg>
);

const QuizCard = () => (
  <svg viewBox="0 0 220 190" className="cs-hand cs-art" aria-hidden>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(6 ${8 + i * 27})`}>
        <rect width="140" height="21" rx="7" className={i === 2 ? "pick" : "soft"} />
        <circle cx="13" cy="10.5" r="5" className={i === 2 ? "on" : "line"} />
        <rect x="26" y="8" width={[78, 94, 86, 64][i]} height="5" rx="2.5" className={i === 2 ? "on" : "ink"} />
      </g>
    ))}
    <g className="pop">
      <rect x="62" y="122" width="152" height="60" rx="13" className="fill" />
      <path d="M82 134q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11Z" className="white" />
      {[92, 74, 84].map((w, i) => <rect key={i} x="101" y={135 + i * 14} width={w} height="5" rx="2.5" className="white type" style={delay(i)} />)}
    </g>
  </svg>
);

const WaterDrop = () => (
  <svg viewBox="0 0 170 200" className="cs-hand cs-art" aria-hidden>
    <defs><clipPath id="cs-drop"><path d="M85 8c22 36 54 66 54 104a54 54 0 0 1-108 0C31 74 63 44 85 8Z" /></clipPath></defs>
    <path d="M85 8c22 36 54 66 54 104a54 54 0 0 1-108 0C31 74 63 44 85 8Z" className="soft edge" />
    <g clipPath="url(#cs-drop)"><g className="level">
      <path d="M-170 84q21-12 42 0t42 0 42 0 42 0 42 0 42 0 42 0 42 0V220H-170Z" className="wave fill" />
    </g></g>
    <path d="M52 108c2-18 10-30 19-42" className="shine" />
  </svg>
);

const ForecastLine = () => (
  <svg viewBox="0 0 240 180" className="cs-hand cs-art" aria-hidden>
    {[30, 70, 110, 150].map((y) => <path key={y} d={`M8 ${y}H232`} className="rule" />)}
    <path d="M12 142C50 128 80 116 112 98s34-14 54-26V150H12Z" className="soft" />
    <path d="M12 142C50 128 80 116 112 98s34-14 54-26" pathLength={1} className="cs-hand-line" />
    <path d="M166 72 224 34" className="dash" />
    {[[12, 142], [62, 121], [112, 98], [166, 72]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r="5" className="cs-hand-dot" style={delay(i * 5)} />)}
    <circle cx="224" cy="34" r="7" className="beat" />
  </svg>
);

const Tables = () => (
  <svg viewBox="0 0 240 190" className="cs-hand cs-art" aria-hidden>
    <path d="M76 46h44v46M164 46h-44M120 124v24M120 148H76M120 148h44" pathLength={1} className="cs-hand-line" />
    {[[10, 18], [164, 18], [87, 78], [10, 122], [164, 122]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect width="66" height="52" rx="8" className="soft edge" />
        <path d="M0 16V8a8 8 0 0 1 8-8h50a8 8 0 0 1 8 8v8Z" className="fill" />
        {[25, 34, 43].map((t, k) => <rect key={t} x="9" y={t} width={[44, 34, 40][k]} height="4" rx="2" className="ink" />)}
      </g>
    ))}
  </svg>
);

const Bars = () => (
  <span className="cs-bars" aria-hidden>{[38, 62, 48, 80, 66, 100].map((h, i) => <i key={i} style={{ height: `${h}%`, ...delay(i) }} />)}</span>
);
const DotGrid = () => (
  <span className="cs-dots" aria-hidden>
    {Array.from({ length: 24 }, (_, i) => <i key={i} className={[3, 10, 17].includes(i) ? "bad" : i < 19 ? "good" : ""} style={delay(i)} />)}
  </span>
);
const PageCard = () => (
  <span className="cs-page" aria-hidden><i><b /><b /><b /></i><Mountain className="h-6 w-6" /><em /></span>
);
const StepList: React.FC<{ steps: string[] }> = ({ steps }) => (
  <ul className="cs-list">
    {steps.map((s, i) => <li key={s} style={delay(i)}><Check className="h-3 w-3" strokeWidth={3.5} aria-hidden />{s}</li>)}
  </ul>
);

const SIZE: Record<Visual, "tall" | "wide" | "small"> = {
  phone: "tall", steps: "tall",
  hand: "wide", face: "wide", map: "wide", quiz: "wide", water: "wide", forecast: "wide", tables: "wide",
  server: "small", chat: "small", lips: "small", bars: "small", grid: "small", page: "small",
};
const DRAWINGS: Partial<Record<Visual, React.FC>> = {
  hand: HandPoints, face: FaceScan, map: TrailMap, quiz: QuizCard, water: WaterDrop, forecast: ForecastLine, tables: Tables,
  server: ServerStack, chat: ChatBubbles, lips: Lips, bars: Bars, grid: DotGrid, page: PageCard,
};

const RoleBento: React.FC<{ role: CaseStudy["role"] }> = ({ role }) => (
  <div className="cs-bento">
    <div data-in className="cs-box cs-role">
      <span className="text-[13px] font-medium text-slate-600">I was the</span>
      <p className="cs-role-title text-slate-900">{role.title}</p>
      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-5">
        {role.facts.map((f) => {
          const Icon = ICONS[f.icon];
          return (
            <li key={f.text} className="flex items-center gap-1.5 text-[12.5px] font-medium text-slate-600">
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {f.text}
            </li>
          );
        })}
      </ul>
    </div>

    <div data-in className="cs-box cs-team" style={delay(1)}>
      <span className="cs-people" aria-hidden>
        {Array.from({ length: role.team.size }, (_, i) => (
          <span key={i} className={i === 0 ? "me" : ""} style={delay(i)}><UserRound className="h-5 w-5" /></span>
        ))}
      </span>
      <span className="mt-auto block text-[16px] font-bold text-slate-900">{role.team.size === 1 ? "Built by me" : `Team of ${role.team.size}`}</span>
      <span className="block text-[13px] leading-snug text-slate-500">{role.team.text}</span>
    </div>

    {role.did.map((d, i) => {
      const Drawing = DRAWINGS[d.visual];
      return (
      <div key={d.title} data-in data-live className={`cs-box cs-did cs-did-${SIZE[d.visual]}`} style={delay(i % 3)}>
        <div className="cs-did-text">
          <span className="block text-[17px] font-bold tracking-tight text-slate-900">{d.title}</span>
          <span className="mt-0.5 block text-[13px] leading-snug text-slate-600">{d.text}</span>
        </div>
        {d.visual === "phone" && d.src && (
          <span className="cs-peek" aria-hidden><img src={d.src} alt="" draggable={false} /></span>
        )}
        {d.steps && <StepList steps={d.steps} />}
        {Drawing && <Drawing />}
      </div>
      );
    })}
  </div>
);

/* ------------------------------ diagrams ------------------------------ */

const FlowNode: React.FC<{ title: string; text: string; icon?: IconName; tag?: string }> = ({ title, text, icon, tag }) => (
  <div className="cs-box cs-node">
    {icon && <Badge name={icon} />}
    {tag && <span className="text-[12px] font-medium text-pink-600">{tag}</span>}
    <span className="text-[14px] font-bold text-slate-900">{title}</span>
    <span className="text-[12.5px] leading-snug text-slate-500">{text}</span>
  </div>
);
const Wire = ({ i }: { i: number }) => <span className="cs-wire" style={delay(i)} aria-hidden><i /></span>;

/** Score ring that fills and counts up the first time it is seen */
const Ring: React.FC<{ value: number }> = ({ value }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1300);
        setShown(value * (1 - (1 - k) ** 3));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <div ref={ref} className="cs-ring" role="img" aria-label={`${value}% accuracy`}>
      <svg viewBox="0 0 120 120" aria-hidden>
        <circle cx="60" cy="60" r="52" />
        <circle cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${shown} 100`} />
      </svg>
      <span className="text-slate-900" aria-hidden>{shown.toFixed(1)}%</span>
    </div>
  );
};

/* ------------------------------ page ------------------------------ */

/** A small heading with three short boxes under it */
const NoteRow: React.FC<{ title?: string; notes: { sign: string; fix: string }[] }> = ({ title, notes }) => (
  <>
    <p data-in className="cs-up mb-2.5 mt-6 text-[13.5px] font-medium text-slate-600">{title}</p>
    <dl className="grid gap-3 sm:grid-cols-3">
      {notes.map((n, i) => (
        <div key={n.sign} data-in style={delay(i)} className="cs-box px-4 py-3">
          <dt className="text-[14px] font-bold text-slate-900">{n.sign}</dt>
          <dd className="text-[13px] text-slate-600">{n.fix}</dd>
        </div>
      ))}
    </dl>
  </>
);

export const CaseStudyView: React.FC<{ project: Project }> = ({ project }) => {
  const study = CASE_STUDIES[project.id];
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [shot, setShot] = useState<Shot | null>(null);
  useReveal(root);

  const zoom = (s: Shot) => {
    setShot(s);
    dialog.current?.showModal();
  };

  if (!study) {
    return (
      <div ref={root}>
        <Section title="What I did">
          <ul className="grid gap-3">
            {project.bullets.map((b, i) => (
              <li key={b} data-in style={delay(i)} className="cs-box p-4 text-[14px] leading-relaxed text-slate-600">{b}</li>
            ))}
          </ul>
        </Section>
      </div>
    );
  }

  const { role, problems, process, flow, phones, web, results } = study;
  const solo = role.team.size === 1;
  const processTitle = process.title ?? "How we worked";

  const thumb = (s: Shot, i: number, kind: "phone" | "web") => (
    <li key={s.src} data-in style={delay(Math.min(i, 4))} className={`cs-up ${kind === "phone" ? "cs-phone-item" : "cs-web-item"}`}>
      <button type="button" onClick={() => zoom(s)} className={kind === "phone" ? "cs-phone" : "cs-web"} aria-label={`Enlarge: ${s.title}`}>
        <img src={s.src} alt={`${project.title}: ${s.title}. ${s.caption}`} loading="lazy" draggable={false} />
      </button>
      <span className="mt-2.5 block text-center text-[13px] font-medium text-slate-700">{s.title}</span>
    </li>
  );

  return (
    <div ref={root}>
      <Section title="My role">
        <RoleBento role={role} />
      </Section>

      <Section title={`The problem, and ${solo ? "my" : "our"} answer`}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {problems.map((p, i) => (
            <li key={p.before} data-in style={delay(i)} className="cs-box cs-problem">
              <Badge name={p.icon} />
              <span>
                <span className="block text-[13px] leading-snug text-slate-500">{p.before}</span>
                <ArrowDown className="my-1.5 h-3.5 w-3.5 text-pink-500" aria-label="became" />
                <span className="block text-[15px] font-bold leading-snug text-slate-900">{p.after}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={solo ? "How I built it" : processTitle}>
        <div data-in data-live className="cs-process">
          <ol className="cs-steps">
            {process.steps.map((s, i) => (
              <li key={s.title} style={delay(i)}>
                <Badge name={s.icon} />
                <span>
                  <span className="block text-[14px] font-bold text-slate-900">{s.title}</span>
                  <span className="block text-[12.5px] leading-snug text-slate-500">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          {process.loop && <p className="cs-loop text-[12.5px] font-medium text-pink-600">
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {process.loop}
          </p>}
        </div>
        {process.dataset && <NoteRow title={process.datasetTitle} notes={process.dataset} />}
        {process.fixes && <NoteRow title={process.fixesTitle} notes={process.fixes} />}
      </Section>

      <Section title={flow.title}>
        <div data-in data-live className="cs-flow">
          <FlowNode {...flow.input[0]} />
          <Wire i={0} />
          <FlowNode {...flow.input[1]} />
          <Wire i={1} />
          <div className="cs-models">
            {flow.models.map((m) => <FlowNode key={m.title} {...m} />)}
          </div>
          <Wire i={2} />
          <FlowNode {...flow.output} />
        </div>
        {flow.levels && (
          <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {flow.levels.map((l, i) => (
              <div key={l.label} data-in style={delay(i)} className="cs-box flex flex-col-reverse justify-end px-4 py-3">
                <dt className="text-[12.5px] text-slate-500">{l.value}</dt>
                <dd className="text-[14px] font-bold text-slate-900">{l.label}</dd>
              </div>
            ))}
          </dl>
        )}
      </Section>

      {phones && <Section title={phones.title}>
        <ul className="cs-strip" tabIndex={0} aria-label={`${phones.title}: screenshots`}>{phones.shots.map((s, i) => thumb(s, i, "phone"))}</ul>
      </Section>}

      {web && <Section title={web.title} note={web.note}>
        <ul className="cs-strip" tabIndex={0} aria-label={`${web.title}: screenshots`}>{web.shots.map((s, i) => thumb(s, i, "web"))}</ul>
      </Section>}

      <Section title="Results">
        {results.accuracy && <div className="mb-3 grid gap-3 sm:grid-cols-[230px_1fr]">
          <div data-in className="cs-box flex flex-col items-center p-5 text-center">
            <Ring value={results.accuracy.score} />
            <span className="mt-3 text-[15px] font-bold leading-snug text-slate-900">{results.accuracy.headline}</span>
            <span className="mt-0.5 text-[12.5px] text-slate-500">{results.accuracy.intro}</span>
          </div>
          <div data-in style={delay(1)} className="cs-box flex items-center px-5 py-3">
            <table className="cs-table">
              <thead>
                <tr className="text-[12px] text-slate-500">
                  <th scope="col">Signs</th>
                  <th scope="col">Read correctly</th>
                  <th scope="col" className="cs-num">Speed</th>
                </tr>
              </thead>
              <tbody>
                {results.accuracy.modules.map((m, i) => (
                  <tr key={m.name} title={`${m.name}: ${m.accuracy}% of ${m.tries.toLocaleString("en")} tries, ${m.ms} ms on average`}>
                    <th scope="row" className="text-[13px] font-medium text-slate-900">{m.name}</th>
                    <td>
                      <span className="flex items-center gap-2.5">
                        <span className="cs-track" aria-hidden><span style={{ width: `${m.accuracy}%`, ...delay(i) }} /></span>
                        <span className="w-[3.2em] shrink-0 text-[13px] font-semibold tabular-nums text-slate-900">{m.accuracy.toFixed(1)}%</span>
                      </span>
                    </td>
                    <td className="cs-num text-[13px] text-slate-600">{(m.ms / 1000).toFixed(2)} s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>}

        <dl className="grid gap-3 sm:grid-cols-3">
          {results.facts.map((f, i) => (
            <div key={f.label} data-in style={delay(i)} className="cs-box flex items-center gap-3 px-4 py-3.5">
              <Badge name={f.icon} />
              <div className="flex flex-col-reverse">
                <dt className="text-[12.5px] leading-snug text-slate-500">{f.label}</dt>
                <dd className="text-[18px] font-bold leading-tight tracking-tight text-slate-900">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div className={`mt-3 grid gap-3 ${results.next ? "sm:grid-cols-[3fr_2fr]" : ""}`}>
          <div data-in className="cs-box cs-role !min-h-0 p-5">
            <span className="text-[13px] font-medium text-slate-600">{results.quote.label}</span>
            <p className="mt-1 text-[16px] font-bold leading-snug text-slate-900">{results.quote.text}</p>
          </div>
          {results.next && <div data-in style={delay(1)} className="cs-box p-5">
            <span className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600">
              What&apos;s next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
            <p className="mt-1 text-[14px] font-medium leading-snug text-slate-900">{results.next}</p>
          </div>}
        </div>
      </Section>

      <dialog ref={dialog} className="cs-zoom" aria-label={shot?.title} onClick={() => dialog.current?.close()} onClose={() => setShot(null)}>
        {shot && (
          <figure>
            <img src={shot.src} alt={`${shot.title}. ${shot.caption}`} />
            <figcaption>
              <b>{shot.title}</b> {shot.caption}
            </figcaption>
          </figure>
        )}
        <button type="button" aria-label="Close picture"><X className="h-4 w-4" /></button>
      </dialog>
    </div>
  );
};
