"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_DATA, type WorkItem } from "@/data/portfolioData";
import { AsciiArt } from "@/components/UI/AsciiArt";
import { FrostHeading } from "@/components/UI/FrostText";
import { getEffectiveVolume } from "@/utils/sound";

/** Laptop playing the demo video: loads near the screen, pauses the moment it leaves. */
const DemoWindow: React.FC<{ item: WorkItem }> = ({ item }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor pressed pause, so don't restart on scroll
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onSound = () => {
      const v = ref.current;
      if (!v) return;
      const volume = getEffectiveVolume();
      v.volume = Math.min(1, volume);
      if (!volume) v.muted = true;
    };
    window.addEventListener("portfolio-sound-change", onSound);
    return () => window.removeEventListener("portfolio-sound-change", onSound);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.volume = Math.min(1, getEffectiveVolume() || 0.6);
    v.muted = !v.muted;
  };

  return (
    <figure>
      <div className="rounded-t-[14px] bg-[#0d0d0e] p-[7px] pb-[9px] ring-1 ring-white/25 sm:p-[9px]">
      <div className="relative aspect-video overflow-hidden rounded-[7px] bg-black">
        <video
          ref={ref}
          src={item.videoUrl}
          poster={item.posterUrl}
          preload="none"
          muted
          loop
          playsInline
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          className="h-full w-full cursor-pointer object-cover"
          aria-label={`Video tour of the ${item.company} website and system`}
        />
        <div className="absolute bottom-3 left-3 flex gap-2">
          <button type="button" onClick={toggle} className="we-ctl" aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button type="button" onClick={toggleSound} className="we-ctl" aria-label={muted ? "Turn sound on" : "Turn sound off"}>
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
      </div>
      <div aria-hidden className="we-base -mx-[5%] h-[13px] rounded-b-[14px] rounded-t-[2px]">
        <div className="mx-auto h-[4px] w-[16%] rounded-b-md bg-black/30" />
      </div>
    </figure>
  );
};

/** Shiny steel binder clip holding the folder's papers */
const BinderClip: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 120 92" aria-hidden className={className}>
    <defs>
      <linearGradient id="we-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fdfdfe" />
        <stop offset=".38" stopColor="#c3c4c8" />
        <stop offset=".5" stopColor="#5d5e63" />
        <stop offset=".58" stopColor="#d8d9dc" />
        <stop offset="1" stopColor="#8b8c91" />
      </linearGradient>
      <linearGradient id="we-steel-x" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6d6e73" />
        <stop offset=".3" stopColor="#ffffff" />
        <stop offset=".55" stopColor="#85868b" />
        <stop offset=".8" stopColor="#f1f1f3" />
        <stop offset="1" stopColor="#77787d" />
      </linearGradient>
    </defs>
    <path d="M44 48 50 24h20l6 24z" fill="url(#we-steel-x)" />
    <circle cx="60" cy="20" r="18" fill="url(#we-steel)" stroke="#77787d" strokeWidth=".8" />
    <circle cx="60" cy="20" r="8" fill="#2a2a2d" stroke="#f4f4f5" strokeWidth="1.6" />
    <path d="M14 46h92l10 34a5 5 0 0 1-5 6H9a5 5 0 0 1-5-6z" fill="url(#we-steel)" stroke="#6b6c71" strokeWidth=".8" />
    <path d="M18 51h84" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".9" />
  </svg>
);

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .13 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const WorkExperience: React.FC = () => (
  <section id="work" className="relative scroll-mt-9 overflow-hidden bg-white pb-14 pt-12 sm:pb-16">
    <style>{`
      .we-paper { background-color: #ececee; background-image: ${GRAIN}; }
      .we-back { background-color: #a9aaae; background-image: ${GRAIN}; }
      html.dark .we-paper { background-color: #2a2a2d; }
      html.dark .we-back { background-color: #454549; }
      .we-body { box-shadow: 0 28px 44px -18px rgba(15,15,17,.32); }
      .we-base { background: linear-gradient(180deg, #fdfdfe, #b4b5ba 45%, #7d7e83 55%, #d9dadd); box-shadow: 0 14px 20px -8px rgba(15,15,17,.45); }
      .we-ctl { display: flex; height: 32px; width: 32px; align-items: center; justify-content: center; border-radius: 9999px; color: #fff; background: rgba(12,12,13,.62); border: 1px solid rgba(255,255,255,.28); transition: background .15s, transform .15s; }
      .we-ctl:hover { background: rgba(12,12,13,.85); }
      .we-ctl:active { transform: scale(.94); }
      .we-phone { background: #0c0c0d; box-shadow: 0 0 0 1px rgba(255,255,255,.22) inset, 0 20px 30px -14px rgba(15,15,17,.6); transition: transform .4s cubic-bezier(.16,1,.3,1); }
      @media (hover: hover) and (prefers-reduced-motion: no-preference) { .we-phone:hover { transform: translateY(-6px) rotate(-1.5deg); } }
    `}</style>

    <div className="relative mx-auto max-w-6xl px-4">
      <div className="flex items-end justify-between gap-4">
        <FrostHeading text="Work" script="Experience" className="pb-6 text-[2.6rem] sm:text-7xl" />
        <AsciiArt shape="house" className="-mb-1 w-[88px] shrink-0 sm:w-[190px]" />
      </div>

      {PORTFOLIO_DATA.work.map((item) => (
        <article key={item.id} className="relative">
          {/* folder: a darker back sheet and a tab on the front one */}
          <div aria-hidden className="we-back absolute inset-x-0 top-3 h-12 rounded-t-[18px]" />
          <div aria-hidden className="we-paper relative h-9 w-[46%] max-w-[300px] rounded-tl-[18px]" style={{ clipPath: "polygon(0 0, 86% 0, 100% 100%, 0 100%)" }} />
          <BinderClip className="absolute right-6 top-0 z-10 w-[72px] rotate-6 sm:right-12 sm:w-[96px]" />

          <div className="we-paper we-body relative grid gap-x-12 gap-y-7 rounded-b-[18px] rounded-tr-[18px] p-5 pt-6 sm:p-9 lg:grid-cols-2 lg:p-10">
            <header className="pt-3 sm:pr-24 sm:pt-0 lg:pr-0">
              <h3 className="text-balance text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-[1.75rem]">{item.role.replace("Full-Stack", "Full\u2011Stack")}</h3>
              <p className="mt-2 text-[15px] text-slate-700">
                <span className="font-semibold text-slate-900">{item.company}</span> · {item.period}
              </p>
              <p className="text-[15px] text-slate-700">{item.about}</p>
            </header>

            {/* laptop with the phone in front */}
            <div className="relative mx-auto w-full max-w-[500px] self-center px-[4%] lg:row-span-2 lg:mt-10">
              <DemoWindow item={item} />
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="we-phone absolute -bottom-3 -right-1 block w-[21%] rounded-[clamp(12px,2vw,20px)] p-[3px] sm:p-1"
                aria-label={`Open the ${item.company} website`}
              >
                <img
                  src={item.phoneUrl}
                  alt={`${item.company} landing page on a phone`}
                  width={390}
                  height={844}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-[clamp(10px,1.7vw,16px)]"
                />
              </a>
            </div>

            <div>
              <dl className="divide-y divide-black/15 border-y border-black/15 dark:divide-white/15 dark:border-white/15">
                {item.story.map((s) => (
                  <div key={s.title} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 text-[15px] leading-snug">
                    <dt className="font-bold text-slate-900">{s.title}</dt>
                    <dd className="text-slate-700">{s.text}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[var(--jelly-border)] px-5 py-2.5 text-sm font-semibold text-[var(--jelly-ink)] transition hover:brightness-105 active:translate-y-px"
                  style={{ background: "var(--jelly-bg)", boxShadow: "var(--jelly-shadow)" }}
                >
                  Visit the website
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="min-w-0 flex-1 basis-48 text-[13px] leading-snug text-slate-600">{item.tags.join(" · ")}</p>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);
