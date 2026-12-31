"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

/** SVG filters behind the frosted letters. Rendered once on the page. */
export const FrostFilters: React.FC = () => (
  <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {[
        { id: "hs-noisy-lg", blur: 6, scale: 24 },
        { id: "hs-noisy-sm", blur: 2.2, scale: 9 },
      ].map((f) => (
        <filter key={f.id} id={f.id} x="-50%" y="-50%" width="200%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="noise" />
          <feGaussianBlur in="SourceGraphic" stdDeviation={f.blur} result="blur" />
          <feDisplacementMap in="blur" in2="noise" scale={f.scale} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
    </defs>
  </svg>
);

/**
 * Text with a hover effect: each letter you touch turns into a blurred, grainy
 * smear and then resolves back to sharp. The next letter softens a little too.
 */
export const NoisyText: React.FC<{
  text: string;
  strength?: "lg" | "sm";
  accentAmp?: boolean;
  className?: string;
}> = ({ text, strength = "lg", accentAmp = false, className }) => {
  const words = useMemo(() => {
    let i = 0;
    return text.split(" ").map((w) => Array.from(w).map((ch) => ({ ch, i: i++ })));
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, wi) => (
          <React.Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {word.map(({ ch, i }) => (
                <span
                  key={i}
                  style={{ "--i": i } as React.CSSProperties}
                  className={`hs-noisy relative inline-block ${accentAmp && ch === "&" ? "text-pink-500" : ""}`}
                >
                  <span className="hs-noisy-base">{ch}</span>
                  <span className={`hs-noisy-fx absolute left-0 top-0 ${strength === "lg" ? "hs-noisy-lg" : "hs-noisy-sm"}`}>
                    {ch}
                  </span>
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
};

/** Section heading: letters clear out of frosted glass, then a chrome script word. */
export const FrostHeading: React.FC<{ text: string; script?: string; className?: string }> = ({ text, script, className = "" }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <h2 ref={ref} className={`frost-h font-extrabold leading-[1.02] tracking-tight text-slate-900 ${seen ? "is-in" : ""} ${className}`}>
      <NoisyText text={text} />
      {script && <> <span className="chrome-script">{script}</span></>}
    </h2>
  );
};
