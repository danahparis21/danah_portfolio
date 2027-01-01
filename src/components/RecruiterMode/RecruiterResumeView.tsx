"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  FileDown,
  Mail,
  MapPin,
  Code2,
  Laptop,
  Smartphone,
  Sparkles,
  Rocket,
  PenLine,
  Award,
  Layers,
  BrainCircuit,
  RotateCcw,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/UI/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

interface RecruiterResumeViewProps {
  onExit: () => void;
}

export const RecruiterResumeView: React.FC<RecruiterResumeViewProps> = ({ onExit }) => {
  const { profile, projects, skills, experience, certificates, achievements } = PORTFOLIO_DATA;

  // Filter out Secret Garden from the technical projects list
  const techProjects = projects.filter((p) => p.id !== "secret-garden");
  const [activeCertIdx, setActiveCertIdx] = React.useState(0);

  const TECH_ICON_SLUG: Record<string, string> = {
    Python: "python",
    JavaScript: "javascript",
    TypeScript: "typescript",
    PHP: "php",
    Java: "openjdk",
    "C++": "cplusplus",
    "HTML/CSS": "html5",
    "React Native": "react",
    Expo: "expo",
    "React.js": "react",
    "Next.js": "nextdotjs",
    Laravel: "laravel",
    "Tailwind CSS": "tailwindcss",
    MediaPipe: "mediapipe",
    TensorFlow: "tensorflow",
    "scikit-learn": "scikitlearn",
    "Git & GitHub": "github",
    Docker: "docker",
    Figma: "figma",
    MySQL: "mysql",
    Supabase: "supabase",
    XAMPP: "xampp",
    Vercel: "vercel",
    "Three.js": "threedotjs",
    "Leaflet.js": "leaflet",
    PostgreSQL: "postgresql",
    Odoo: "odoo",
    "Cloudflare Pages": "cloudflarepages",
    "Claude Code": "claude",
    "Google Gemini": "googlegemini",
    DeepSeek: "deepseek",
  };

  return (
    <div className="relative min-h-screen bg-white text-slate-800 pb-24 selection:bg-slate-100 selection:text-slate-900">
      {/* Subtle Dot Grid Canvas overlay matching the paper aesthetic */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(0, 0, 0, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8 pt-8 sm:pt-12">
        {/* Top Control Bar: Quick Actions (No "One Page View" text) */}
        <div className="flex items-center justify-end gap-2.5 pb-6 border-b border-slate-200/80 mb-8 sm:mb-10 text-xs">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-50 font-medium text-xs transition shadow-2xs"
          >
            <RotateCcw className="w-3 h-3 text-slate-500" />
            <span>Back to Interactive OS</span>
          </button>

          <a
            href={profile.resumePath}
            download="MicaDanah_Paris_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-medium text-xs transition shadow-2xs"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>PDF Resume</span>
          </a>
        </div>

        {/* ── HEADER BIO (Natural Color Photo on Left, Bio on Right) ── */}
        <header className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 pb-8">
          {/* Portrait Headshot — Natural Color, No Black & White */}
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 shrink-0 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-50 group">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              priority
              sizes="(min-width: 640px) 144px, 112px"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
          </div>

          {/* Bio Typography & Minimalist Inline Accents */}
          <div className="flex-1 space-y-3 sm:space-y-3.5">
            <div>
              <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-slate-900">
                {profile.name}
              </h1>
              <p className="mt-1 text-xs sm:text-sm font-mono text-slate-500">
                {profile.tagline}
              </p>
            </div>

            {/* Editorial bio paragraph with minimalist neutral badges */}
            <div className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-slate-700 space-y-2">
              <p>
                I&apos;m a BSIT student &amp;{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <Code2 className="w-3 h-3 text-slate-600" /> full-stack
                </span>{" "}
                developer. I build{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <Laptop className="w-3 h-3 text-slate-600" /> web
                </span>{" "}
                &amp;{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <Smartphone className="w-3 h-3 text-slate-600" /> mobile apps
                </span>
                , and these days I&apos;m focused on{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <Sparkles className="w-3 h-3 text-slate-600" /> applied AI
                </span>{" "}
                &amp; computer vision.
              </p>

              <p>
                Right now I&apos;m learning and building{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <Rocket className="w-3 h-3 text-slate-600" /> practical software
                </span>{" "}
                and turning{" "}
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-slate-800 text-[11px] font-mono font-medium align-baseline shadow-2xs">
                  <PenLine className="w-3 h-3 text-slate-600" /> ideas
                </span>{" "}
                into working tools people can actually use.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-mono text-slate-500">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition inline-flex items-center gap-0.5"
              >
                github <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>
              <span className="text-slate-300">/</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-900 transition inline-flex items-center gap-0.5"
              >
                linkedin <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>
              <span className="text-slate-300">/</span>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-slate-900 transition inline-flex items-center gap-0.5"
              >
                email <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>
              <span className="text-slate-300">/</span>
              <span className="text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Batangas, PH
              </span>
            </div>
          </div>
        </header>

        {/* ── HIGHLIGHTS & STATS GRID (Bryl Lim Style — Minimalist Monochrome) ── */}
        <section className="border border-slate-200/90 rounded-2xl bg-white divide-y divide-slate-200/80 shadow-2xs my-6 sm:my-8 overflow-hidden">
          {/* Row 1: Key Affiliations & Roles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            <div className="p-3.5 sm:p-4 flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 shrink-0">
                <BrainCircuit className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-slate-900 tracking-tight">
                  SEÑAS FSL AI
                </div>
                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  Lead ML Engineer
                </div>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 shrink-0">
                <Award className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-slate-900 tracking-tight">
                  SiKAPTala 2026
                </div>
                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  National CS Participant
                </div>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 flex items-center gap-3">
              <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 shrink-0">
                <Layers className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-slate-900 tracking-tight">
                  BatStateU TNEU
                </div>
                <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                  BS IT · Class 2027
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Actual Metrics & Numbers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
            <div className="p-3.5 sm:p-4">
              <div className="flex items-center gap-1 font-mono text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                <span>90.12%</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                Model Recognition Accuracy
              </div>
            </div>

            <div className="p-3.5 sm:p-4">
              <div className="flex items-center gap-1 font-mono text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                <span>Techno Fair 2026</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                Best Team Collaboration
              </div>
            </div>

            <div className="p-3.5 sm:p-4">
              <div className="flex items-center gap-1 font-mono text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                <span>1st Place</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
                SDG Advocacy Video Award
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 01 — PROJECTS (Technical Projects Only, Secret Garden Excluded) ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              01 — Featured Projects
            </h2>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] text-slate-400 hover:text-slate-900 transition flex items-center gap-0.5 uppercase tracking-wider"
            >
              All Code on GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Visual Bento Grid (3 top + 2 bottom, fewer words + custom mini UI art) */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 pt-2">
            {techProjects.map((p, idx) => {
              const spanClass = idx < 3 ? "md:col-span-2" : "md:col-span-3";
              return (
                <article
                  key={p.id}
                  className={`${spanClass} group relative overflow-hidden rounded-2xl border border-slate-200/85 bg-[#fafafa] p-4 sm:p-5 shadow-[0_6px_20px_-8px_rgba(23,23,23,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-200 hover:shadow-[0_14px_30px_-10px_rgba(23,23,23,0.12)] flex flex-col justify-between md:min-h-[240px]`}
                >
                  {/* Header: Title + Short 1-Line Summary + Links */}
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-mono text-sm sm:text-[15px] font-bold tracking-tight text-slate-900">
                        {p.title}
                      </h3>
                      <div className="flex items-center gap-2 font-mono text-[10px] shrink-0">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-semibold text-pink-600 hover:text-pink-700"
                          >
                            LIVE <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                        {p.githubUrls?.[0] && (
                          <a
                            href={p.githubUrls[0].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-slate-400 hover:text-slate-900"
                          >
                            CODE <ArrowUpRight className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-slate-500">
                      {p.subtitle}
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] sm:text-[10.5px] text-slate-400">
                      Role: <span className="text-slate-600">{p.role}</span>
                    </p>
                  </div>

                  {/* Custom Mini UI Art per Project */}
                  <div className="mt-3.5 pt-1">
                    {p.id === "senas" && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                          <span>FSL Recognition</span>
                          <span className="font-semibold text-slate-800">90.12%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-[90%] rounded-full bg-pink-400" />
                        </div>
                        <div className="flex items-center justify-between text-[9.5px] font-mono text-slate-400">
                          <span>MediaPipe · LSTM</span>
                          <span className="text-emerald-600 font-medium">On-Device</span>
                        </div>
                      </div>
                    )}

                    {p.id === "blessence" && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                        <div className="text-[10px] font-mono text-slate-400 mb-2">Undertone Match</div>
                        <div className="flex items-center gap-1.5">
                          {["#f3d2c1", "#e5b299", "#c68b59", "#8d5524"].map((hex) => (
                            <span
                              key={hex}
                              className="h-6 w-6 rounded-full border border-white shadow-xs"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                          <span className="ml-auto rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[9.5px] text-white">
                            Try-On
                          </span>
                        </div>
                      </div>
                    )}

                    {p.id === "lakbay" && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-xs">
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
                          <span>GPS Trail</span>
                          <span className="text-emerald-600 font-semibold">4 Summits</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          <div className="h-0.5 flex-1 bg-slate-200 rounded-full" />
                          <span className="h-2 w-2 rounded-full bg-pink-400" />
                          <div className="h-0.5 flex-1 bg-slate-200 rounded-full" />
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                        </div>
                      </div>
                    )}

                    {p.id === "ai-reviewer" && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-xs space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="grid grid-cols-5 gap-1">
                            {[1, 1, 1, 0, 1, 1, 1, 1, 1, 0].map((ok, i) => (
                              <span
                                key={i}
                                className={`h-2.5 w-2.5 rounded-[3px] ${ok ? "bg-pink-400/85" : "bg-pink-100"
                                  }`}
                              />
                            ))}
                          </div>
                          <div className="flex-1 text-right">
                            <div className="font-mono text-[10px] text-slate-400">OpenAI</div>
                            <div className="font-mono text-xs font-semibold text-slate-800">700 Items</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] font-mono text-slate-400">
                          <span>Instant AI Reasoning</span>
                          <span className="text-pink-600 font-medium">IT Passport</span>
                        </div>
                      </div>
                    )}

                    {p.id === "lazuli" && (
                      <div className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-xs space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 border border-slate-200 font-mono text-[11px] font-bold text-slate-600">
                              450
                            </div>
                            <div>
                              <div className="font-mono text-[10px] text-slate-400">Daily Intake</div>
                              <div className="font-mono text-xs font-semibold text-slate-800">Smart Tumbler</div>
                            </div>
                          </div>
                          <span className="rounded-full bg-slate-50 px-2 py-0.5 font-mono text-[9.5px] font-medium text-slate-700 border border-slate-100">
                            Expo
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full w-[22%] rounded-full bg-slate-400" />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 02 — EXPERIENCE & LEADERSHIP ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              02 — Experience &amp; Leadership
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
            {experience.slice(0, 4).map((exp, i) => (
              <div key={i} className="py-3.5 px-1 transition hover:bg-slate-50/70">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                    <span className="font-mono text-xs text-slate-400 shrink-0 sm:w-28">{exp.period}</span>
                    <h3 className="text-[14.5px] font-semibold text-slate-900">{exp.role}</h3>
                  </div>
                  <div className="text-xs text-slate-500 font-mono sm:text-right">{exp.company}</div>
                </div>
                {exp.bullets[0] && (
                  <p className="mt-1 sm:pl-[8.5rem] text-xs text-slate-500 leading-relaxed">
                    {exp.bullets[0]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 03 — TECHNICAL STACK ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              03 — Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            {[
              { title: "Languages & Core", items: skills.programming, Icon: Code2, dot: "bg-pink-400" },
              { title: "Frameworks & Mobile", items: skills.frameworks, Icon: Smartphone, dot: "bg-slate-400" },
              { title: "AI & Computer Vision", items: skills.ai_ml, Icon: Sparkles, dot: "bg-slate-400" },
              { title: "Developer Tools & Cloud", items: skills.tools, Icon: Layers, dot: "bg-emerald-400" },
              { title: "AI-Assisted Development", items: skills.ai_assisted, Icon: Sparkles, dot: "bg-slate-400" },
            ].map(({ title, items, Icon, dot }) => (
              <div key={title} className="p-4 rounded-2xl border border-slate-200/80 bg-white space-y-2.5 shadow-2xs sm:last:odd:col-span-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {title}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => {
                    const slug = TECH_ICON_SLUG[item];
                    return (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/80 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                      >
                        {slug ? (
                          <img
                            src={`https://cdn.simpleicons.org/${slug}`}
                            alt=""
                            // black logos turn white in dark mode
                            className={`h-3.5 w-3.5 shrink-0 ${/^(openjdk|nextdotjs|threedotjs|expo|github|vercel)$/.test(slug) ? "dark:brightness-0 dark:invert" : ""}`}
                            loading="lazy"
                          />
                        ) : (
                          <Sparkles className="h-3 w-3 text-slate-500 shrink-0" />
                        )}
                        {item}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 04 — EDUCATION & CERTIFICATIONS ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              04 — Education &amp; Certifications
            </h2>
          </div>

          <div className="p-4 rounded-xl border border-slate-200/80 bg-white space-y-1 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h3 className="text-sm font-semibold text-slate-900">
                {profile.education.university}
              </h3>
              <span className="font-mono text-xs text-slate-400">
                {profile.education.graduation}
              </span>
            </div>
            <p className="text-xs text-slate-600 font-mono">
              {profile.education.degree}
            </p>
          </div>

          {/* Fanned-Out Interactive Certificate Deck (Desktop) */}
          <div className="hidden md:block pt-2">
            <div className="relative mx-auto h-[230px] max-w-[600px] flex items-center justify-center">
              {certificates.map((cert, idx) => {
                const offset = idx - activeCertIdx;
                const absOffset = Math.abs(offset);
                const isActive = offset === 0;
                const rotateDeg = offset * 6;
                const translateX = offset * 105;
                const translateY = absOffset * 12;
                const scale = isActive ? 1 : Math.max(0.84, 1 - absOffset * 0.08);
                const zIndex = certificates.length - absOffset;
                const issuerLower = cert.issuer.toLowerCase();
                const isCertiport = issuerLower.includes("certiport");
                const isSP = issuerLower.includes("singapore");

                return (
                  <div
                    key={cert.id}
                    onClick={() => setActiveCertIdx(idx)}
                    style={{
                      transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${scale})`,
                      zIndex,
                      opacity: absOffset > 2 ? 0 : isActive ? 1 : Math.max(0.45, 1 - absOffset * 0.28),
                      pointerEvents: absOffset > 2 ? "none" : "auto",
                    }}
                    className={`absolute w-[280px] rounded-2xl border bg-white p-5 text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-between ${isActive
                        ? "border-pink-200/90 shadow-[0_20px_42px_-14px_rgba(23,23,23,0.18)]"
                        : "border-slate-200/80 shadow-[0_10px_24px_-10px_rgba(23,23,23,0.09)] hover:border-pink-200"
                      }`}
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 shadow-2xs">
                      {isCertiport ? (
                        <span className="font-mono text-xs font-extrabold tracking-tighter text-slate-600">CP</span>
                      ) : isSP ? (
                        <span className="font-mono text-xs font-extrabold tracking-tighter text-rose-600">SP</span>
                      ) : (
                        <span className="font-mono text-xs font-extrabold tracking-tighter text-pink-600">TF</span>
                      )}
                    </div>
                    <div className="text-[13.5px] font-semibold text-slate-900 leading-snug">
                      {cert.title}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {cert.issuer} · {cert.date}
                    </div>
                    <a
                      href={cert.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3.5 inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-widest text-slate-400 hover:text-pink-600"
                    >
                      <span>&lt; View &gt;</span>
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              {certificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCertIdx(idx)}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] transition ${idx === activeCertIdx
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                    }`}
                >
                  {cert.title.split("–")[0].trim()}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Swipeable Carousel (Mobile) */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pt-1 pb-2 md:hidden">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="snap-center shrink-0 w-[230px] p-3.5 rounded-2xl border border-slate-200/80 bg-white flex flex-col justify-between text-xs shadow-sm"
              >
                <div>
                  <div className="font-medium text-slate-900 leading-snug">{cert.title}</div>
                  <div className="text-[10.5px] text-slate-400 font-mono mt-1">{cert.issuer}</div>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-400">
                  <span>{cert.date}</span>
                  <span className="text-pink-600">&lt; View &gt;</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 05 — HONORS & RESEARCH PRESENTATIONS ── */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              05 — Honors &amp; Research Presentations
            </h2>
          </div>

          <div className="divide-y divide-slate-200/70">
            {achievements.map((a) => (
              <div key={a.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                <div>
                  <span className="font-semibold text-slate-900">{a.award}</span>
                  <span className="text-slate-500"> — {a.title}</span>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">{a.organization}</div>
                </div>
                <span className="font-mono text-xs text-slate-400 shrink-0">{a.year}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Dotted Line Separator */}
        <div className="my-8 flex items-center justify-center gap-1 text-slate-300 select-none font-mono text-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i}>·</span>
          ))}
        </div>

        {/* ── 06 — CONNECT & GET IN TOUCH ── */}
        <section className="space-y-4 pb-12">
          <div className="flex items-center justify-between pb-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">
              06 — Connect &amp; Get in Touch
            </h2>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/90 bg-white shadow-2xs space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              I&apos;m always excited to collaborate on applied AI research, sign language accessibility, or modern full-stack web and mobile systems. Feel free to reach out directly.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1 text-xs">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 text-white font-medium hover:bg-slate-800 transition"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{profile.email}</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github.com/danahparis21</span>
                <ArrowUpRight className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>
        </section>

        {/* Editorial Footer */}
        <footer className="pt-6 border-t border-slate-200/80 text-center font-mono text-xs text-slate-400">
          &copy; Mica Danah P. Paris &middot; micadanah21@gmail.com
        </footer>
      </div>

      {/* Floating Bottom Quick Action Pill */}
      <div className="fixed bottom-5 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 p-1.5 rounded-full bg-slate-900/90 text-white backdrop-blur-md shadow-xl border border-white/20 text-xs font-mono">
          <button
            onClick={onExit}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition active:scale-95"
          >
            <RotateCcw className="w-3 h-3 text-slate-300" />
            <span>Interactive Danah OS</span>
          </button>

          <span className="h-3 w-px bg-white/20" />

          <a
            href={profile.resumePath}
            download="MicaDanah_Paris_Resume.pdf"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 hover:bg-slate-100 font-semibold transition active:scale-95 shadow-sm"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
};
