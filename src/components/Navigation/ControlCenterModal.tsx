"use client";

/**
 * Control Center — light, frosted iOS/macOS-style tiles floating on a blurred page.
 *  - No big container: just soft tiles, one pink icon colour, dark readable labels.
 *  - Phone: drops down from the TOP like the real thing. Swipe down from the header to open it
 *    (pass `onOpen`), swipe up or tap outside to close.
 *  - Laptop: the same tiles tucked into the top-right corner under the menu bar.
 */

import React, { useEffect, useRef, useState } from "react";
import {
  Wifi,
  Radio,
  Volume2,
  VolumeX,
  Layers,
  X,
  User,
  Code2,
  Briefcase,
  Film,
  Award,
  Phone,
  Flower2,
  BookOpen,
  MousePointer2,
  House,
  FolderOpen,
  Palette,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import {
  playUiClick,
  setUiVolume,
  getUiVolume,
  setCursorTutorialEnabled,
  isCursorTutorialEnabled,
} from "@/utils/sound";
import { setAccent, useAccent } from "@/utils/accent";

interface ControlCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional: lets a swipe-down from the top of the phone screen open the panel. */
  onOpen?: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSection: (sectionId: string) => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
}

const ICON = "h-5 w-5";
const NAV = [
  { id: "hero", label: "Home", icon: <House className={ICON} /> },
  { id: "work", label: "Work", icon: <Briefcase className={ICON} /> },
  { id: "projects", label: "Projects", icon: <FolderOpen className={ICON} /> },
  { id: "about", label: "About Me", icon: <User className={ICON} /> },
  { id: "tech-stack", label: "Tech Stack", icon: <Code2 className={ICON} /> },
  { id: "certificates", label: "Certificates", icon: <Award className={ICON} /> },
  { id: "achievements", label: "Awards", icon: <Film className={ICON} /> },
  { id: "contact", label: "Contact", icon: <Phone className={ICON} /> },
  { id: "garden", label: "Garden", icon: <Flower2 className={ICON} /> },
];

const INK = "#535353"; // icons: neutral control-panel gray

export const ControlCenterModal: React.FC<ControlCenterModalProps> = ({
  isOpen,
  onClose,
  onOpen,
  soundEnabled,
  onToggleSound,
  onOpenSection,
  recruiterMode,
  onToggleRecruiterMode,
}) => {
  const [mounted, setMounted] = useState(isOpen);
  const [closing, setClosing] = useState(false);
  const [wifiOn, setWifiOn] = useState(true);
  const [airDropOn, setAirDropOn] = useState(true);
  const [cursorTutorialOn, setCursorTutorialOn] = useState(isCursorTutorialEnabled());
  const pinkOn = useAccent() === "pink";
  const [volume, setVolume] = useState(getUiVolume());
  const [current, setCurrent] = useState<string | null>(null);

  const overlayRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const touchY = useRef<number | null>(null);

  useEffect(() => {
    setUiVolume(volume);
  }, [volume]);

  /* mount on open, play the exit animation on close */
  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setClosing(false);
      return;
    }
    if (!mounted) return;
    setClosing(true);
    const t = window.setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, 240);
    return () => window.clearTimeout(t);
  }, [isOpen, mounted]);

  /* Esc, scroll lock, which section you're on */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const mid = window.innerHeight * 0.4;
    let found: string | null = null;
    for (const n of NAV) {
      const el = document.getElementById(n.id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= mid) {
        found = n.id;
        break;
      }
    }
    setCurrent(found);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  /* phone: swipe down from the header area to pull the panel open */
  useEffect(() => {
    if (isOpen || !onOpen) return;
    let active = false;
    let fired = false;
    let sx = 0;
    let sy = 0;
    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      if (window.innerWidth < 640 && t.clientY <= 64) {
        active = true;
        fired = false;
        sx = t.clientX;
        sy = t.clientY;
      }
    };
    const move = (e: TouchEvent) => {
      if (!active || fired) return;
      const t = e.touches[0];
      const dy = t.clientY - sy;
      const dx = Math.abs(t.clientX - sx);
      if (dy > 8 && dy > dx && e.cancelable) e.preventDefault(); // stop pull-to-refresh
      if (dy > 56 && dy > dx * 1.4) {
        fired = true;
        onOpen();
      }
    };
    const end = () => {
      active = false;
    };
    document.addEventListener("touchstart", start, { passive: true });
    document.addEventListener("touchmove", move, { passive: false });
    document.addEventListener("touchend", end, { passive: true });
    document.addEventListener("touchcancel", end, { passive: true });
    return () => {
      document.removeEventListener("touchstart", start);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", end);
      document.removeEventListener("touchcancel", end);
    };
  }, [isOpen, onOpen]);

  if (!mounted) return null;

  const click = () => playUiClick(soundEnabled);
  const go = (id: string) => {
    click();
    onClose();
    window.setTimeout(() => onOpenSection(id), 60); // after page scroll is unlocked again
  };

  /* swipe up on the overlay to close it (phone) */
  const canSwipe = () => {
    const o = overlayRef.current;
    return !!o && o.scrollTop === 0 && o.scrollHeight <= o.clientHeight + 1;
  };
  const tStart = (e: React.TouchEvent) => {
    touchY.current = canSwipe() ? e.touches[0].clientY : null;
    if (stackRef.current) stackRef.current.style.transition = "none";
  };
  const tMove = (e: React.TouchEvent) => {
    if (touchY.current === null || !stackRef.current) return;
    const dy = Math.min(0, e.touches[0].clientY - touchY.current);
    stackRef.current.style.transform = `translateY(${dy * 0.8}px)`;
  };
  const tEnd = (e: React.TouchEvent) => {
    if (touchY.current === null || !stackRef.current) return;
    const dy = e.changedTouches[0].clientY - touchY.current;
    touchY.current = null;
    stackRef.current.style.transition = "";
    if (dy < -70) onClose();
    else stackRef.current.style.transform = "";
  };

  const muted = !soundEnabled || volume === 0;
  const shown = soundEnabled ? volume : 0;
  const idx = (i: number) => ({ "--i": i }) as React.CSSProperties;

  return (
    <div
      ref={overlayRef}
      className="cc-overlay fixed inset-0 z-[70] flex select-none items-start justify-center overflow-y-auto px-5 pb-8 pt-[calc(env(safe-area-inset-top)+28px)] sm:justify-end sm:px-4 sm:pt-12"
      data-closing={closing}
      onClick={onClose}
      onTouchStart={tStart}
      onTouchMove={tMove}
      onTouchEnd={tEnd}
    >
      <style>{`
        @keyframes cc-fade { from { opacity: 0 } to { opacity: 1 } }
        @keyframes cc-fade-out { to { opacity: 0 } }
        @keyframes cc-pop { from { opacity: 0; transform: translateY(-14px) scale(.97) } to { opacity: 1; transform: none } }
        @keyframes cc-pop-out { to { opacity: 0; transform: translateY(-10px) scale(.97) } }
        @keyframes cc-drop { from { opacity: 0; transform: translateY(-22px) scale(.92) } to { opacity: 1; transform: none } }
        @keyframes cc-lift { to { opacity: 0; transform: translateY(-12px) scale(.95) } }

        /* dimmed & blurred backdrop so the control panel stands out clearly */
        .cc-overlay { background: rgba(23, 23, 23, 0.25); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); animation: cc-fade .25s ease both; overscroll-behavior: contain; }
        .cc-overlay[data-closing="true"] { animation: cc-fade-out .24s ease both; }

        /* the glass container: only this area is blurred */
        .cc-glass {
          border-radius: 34px; padding: 14px;
          background: linear-gradient(180deg, rgba(255,255,255,.5), rgba(255,255,255,.32));
          -webkit-backdrop-filter: blur(26px) saturate(1.6); backdrop-filter: blur(26px) saturate(1.6);
          border: 1px solid rgba(255,255,255,.65);
          box-shadow: 0 24px 60px -22px rgba(42,42,42,.38), inset 0 1px 0 rgba(255,255,255,.85);
          animation: cc-pop .3s cubic-bezier(.2,.9,.25,1) backwards;
          transition: transform .25s cubic-bezier(.2,.9,.25,1);
        }
        .cc-overlay[data-closing="true"] .cc-glass { animation: cc-pop-out .22s ease forwards; }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .cc-glass { background: rgba(247,247,247,.95); }
        }

        .cc-grid > * { animation: cc-drop .5s cubic-bezier(.2,.9,.25,1) backwards; animation-delay: calc(var(--i, 0) * 30ms); }
        .cc-overlay[data-closing="true"] .cc-grid > * { animation: cc-lift .2s ease forwards; animation-delay: 0s; }

        /* round buttons: see-through until you press them */
        .cc-item { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; -webkit-tap-highlight-color: transparent; }
        .cc-circle {
          position: relative; width: 100%; aspect-ratio: 1; border-radius: 9999px; display: flex; align-items: center; justify-content: center;
          color: ${INK}; background: rgba(255,255,255,.3); border: 1px solid rgba(255,255,255,.7);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 8px 18px -14px rgba(42,42,42,.35);
          transition: transform .22s cubic-bezier(.34,1.56,.64,1), background .2s, box-shadow .2s;
        }
        .cc-item:hover .cc-circle { background: rgba(255,255,255,.5); transform: scale(1.06); }
        .cc-item:active .cc-circle { transform: scale(.94); }
        .cc-item[data-active="true"] .cc-circle { background: rgba(255,255,255,.96); color: #3b3b3b; box-shadow: 0 0 0 2px rgba(255,255,255,.9), 0 10px 22px -12px rgba(42,42,42,.45); }
        .cc-label { max-width: 100%; text-align: center; white-space: nowrap; font-size: 10.5px; letter-spacing: -.01em; font-weight: 500; line-height: 1.15; color: #3b3b3b; text-shadow: 0 1px 0 rgba(255,255,255,.5); }

        /* tiles */
        .cc-tile { border-radius: 26px; transition: transform .15s, background .2s; -webkit-tap-highlight-color: transparent; }
        .cc-white { background: rgba(255,255,255,.42); border: 1px solid rgba(255,255,255,.7); box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 10px 22px -16px rgba(42,42,42,.35); }
        .cc-gray { background: rgba(255,255,255,.26); border: 1px solid rgba(255,255,255,.6); box-shadow: inset 0 1px 0 rgba(255,255,255,.6); }
        button.cc-tile:active { transform: scale(.97); }
        .cc-mini { width: 100%; aspect-ratio: 1; border-radius: 9999px; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,.7); transition: background .2s, transform .15s; }
        .cc-mini:active { transform: scale(.92); }
        .cc-pill { border-radius: 9999px; background: rgba(255,255,255,.5); border: 1px solid rgba(255,255,255,.75); box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 6px 14px -10px rgba(42,42,42,.4); color: #3b3b3b; transition: transform .15s, background .2s; }
        .cc-pill:hover { background: rgba(255,255,255,.7); }
        .cc-pill:active { transform: scale(.95); }
        .cc-overlay button:focus-visible, .cc-overlay a:focus-visible { outline: 2px solid rgba(72,72,72,.6); outline-offset: 3px; }

        @media (prefers-reduced-motion: reduce) {
          .cc-overlay, .cc-glass, .cc-grid > *, .cc-overlay[data-closing="true"] .cc-grid > * { animation-duration: .01s !important; animation-delay: 0s !important; }
        }
      `}</style>

      <div
        ref={stackRef}
        role="dialog"
        aria-modal="true"
        aria-label="Control Center"
        className="cc-stack cc-glass w-full max-w-[380px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cc-grid grid grid-cols-4 gap-x-3 gap-y-3">
          {/* ── section shortcuts + email ── */}
          <div className="col-span-4 grid grid-cols-5 gap-x-2.5 gap-y-3" style={idx(0)}>
          {NAV.map((item, i) => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? "true" : undefined}
                data-active={active}
                className="cc-item"
                style={idx(i)}
              >
                <span className="cc-circle">{item.icon}</span>
                <span className="cc-label">{item.label}</span>
              </button>
            );
          })}
          <a
            href="/blogs"
            onClick={click}
            className="cc-item"
            style={idx(NAV.length)}
          >
            <span className="cc-circle">
              <BookOpen className={ICON} />
            </span>
            <span className="cc-label">Stories</span>
          </a>
          </div>

          {/* ── connectivity (gray glass cluster) ── */}
          <div className="cc-tile cc-gray col-span-2 grid grid-cols-2 gap-2 p-2.5" style={idx(8)}>
            {[
              { label: "Wi-Fi", on: wifiOn, toggle: () => setWifiOn(!wifiOn), icon: <Wifi className="h-5 w-5" /> },
              { label: "AirDrop", on: airDropOn, toggle: () => setAirDropOn(!airDropOn), icon: <Radio className="h-5 w-5" /> },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-pressed={b.on}
                onClick={() => {
                  click();
                  b.toggle();
                }}
                className="flex min-w-0 flex-col items-center gap-1.5"
              >
                <span
                  className="cc-mini"
                  style={{
                    background: b.on ? "rgba(255,255,255,.96)" : "rgba(255,255,255,.28)",
                    color: INK,
                  }}
                >
                  {b.icon}
                </span>
                <span className="text-[11px] font-medium leading-none text-[#3b3b3b]">
                  {b.label}
                </span>
              </button>
            ))}
          </div>

          {/* ── clean view ── */}
          <button
            type="button"
            onClick={() => {
              click();
              onToggleRecruiterMode();
            }}
            aria-pressed={recruiterMode}
            className="cc-tile cc-white col-span-2 flex flex-col justify-between p-3.5 text-left"
            style={{ ...idx(9), ...(recruiterMode ? { background: "rgba(255,255,255,.92)" } : {}) }}
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ background: recruiterMode ? "rgba(122,122,122,.15)" : "rgba(255,255,255,.6)", color: INK }}
            >
              <Layers className="h-5 w-5" />
            </span>
            <span className="block">
              <span className="block text-[14px] font-semibold leading-tight text-[#3b3b3b]">Clean View</span>
              <span className="block text-[11.5px] text-[#7c7c7c]">{recruiterMode ? "On · tap to exit" : "One simple page"}</span>
            </span>
          </button>

          {/* ── pink mode: brings back the original look ── */}
          <button
            type="button"
            role="switch"
            aria-checked={pinkOn}
            onClick={(e) => {
              click();
              const r = e.currentTarget.getBoundingClientRect();
              setAccent(pinkOn ? "neutral" : "pink", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
            className="cc-tile cc-white col-span-4 flex items-center justify-between px-4 py-3 text-left"
            style={{ ...idx(10), ...(pinkOn ? { background: "rgba(255,255,255,.92)" } : {}) }}
          >
            <span className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ background: "linear-gradient(180deg, #ffd3e0, #ff9dbd)", color: "#4a1230" }}
              >
                <Palette className="h-4 w-4" />
              </span>
              <span className="block">
                <span className="block text-[13.5px] font-semibold leading-tight text-[#3b3b3b]">Pink Mode</span>
                <span className="block text-[11.5px] text-[#606060]">
                  {pinkOn ? "On · everything is pink" : "Turn the whole desktop pink"}
                </span>
              </span>
            </span>
            <span className="cc-pill px-3 py-1 text-[12px] font-semibold">{pinkOn ? "On" : "Off"}</span>
          </button>

          {/* ── cursor tutorial ── */}
          <button
            type="button"
            onClick={() => {
              click();
              const next = !cursorTutorialOn;
              setCursorTutorialOn(next);
              setCursorTutorialEnabled(next);
            }}
            aria-pressed={cursorTutorialOn}
            className="cc-tile cc-white col-span-4 flex items-center justify-between px-4 py-3 text-left"
            style={{ ...idx(10), ...(cursorTutorialOn ? { background: "rgba(255,255,255,.92)" } : {}) }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{ background: cursorTutorialOn ? "rgb(var(--pink-400) / .14)" : "rgba(122,122,122,.12)", color: cursorTutorialOn ? "rgb(var(--pink-500))" : INK }}
              >
                <MousePointer2 className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[13.5px] font-semibold leading-tight text-[#3b3b3b]">Cursor Tutorial</div>
                <div className="text-[11.5px] text-[#7c7c7c]">{cursorTutorialOn ? "On · interactive hints visible" : "Off · hints hidden"}</div>
              </div>
            </div>
            <span className="cc-pill px-3 py-1 text-[12px] font-semibold">
              {cursorTutorialOn ? "On" : "Off"}
            </span>
          </button>

          {/* ── sound ── */}
          <div className="cc-tile cc-white col-span-4 px-4 py-3.5" style={idx(11)}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[13.5px] font-semibold text-[#3b3b3b]">Sound effects</span>
              <button
                type="button"
                onClick={() => {
                  if (muted) {
                    if (volume === 0) setVolume(60);
                    if (!soundEnabled) onToggleSound();
                  } else {
                    onToggleSound();
                  }
                }}
                className="cc-pill px-3 py-1 text-[12px] font-semibold"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>
            <div className="relative h-10 overflow-hidden rounded-full bg-[rgba(112,112,112,.2)] focus-within:ring-2 focus-within:ring-white/90">
              <div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{
                  width: `${Math.max(shown, 0)}%`,
                  minWidth: shown > 0 ? 40 : 0,
                  background: "rgba(255,255,255,.97)",
                  boxShadow: "0 2px 8px rgba(42,42,42,.18)",
                  transition: "width .05s",
                }}
              />
              <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" style={{ color: muted ? "#8b8b8b" : INK }}>
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={shown}
                aria-label="Sound effects volume"
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  if (v > 0 && !soundEnabled) onToggleSound();
                  if (v === 0 && soundEnabled) onToggleSound();
                }}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </div>
          </div>

          {/* ── close ── */}
          <div className="col-span-4 flex justify-center pt-1" style={idx(11)}>
            <button
              type="button"
              onClick={() => {
                click();
                onClose();
              }}
              className="cc-pill flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium"
            >
              <X className="h-4 w-4" style={{ color: INK }} />
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};