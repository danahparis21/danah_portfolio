"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export type BootPhase = "wait" | "load" | "move" | "done";

/** wait -> load (dust gathers, % climbs) -> move (ripple, then it glides home) -> done */
export function useBootIntro(start: boolean, loadMs: number, moveMs: number) {
    const [phase, setPhase] = useState<BootPhase>("wait");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!start) return;
        const skip =
            window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 10;
        setPhase(skip ? "done" : "load");
    }, [start]);

    useEffect(() => {
        if (phase === "load") {
            const t0 = performance.now();
            let timer: ReturnType<typeof setTimeout>;
            const id = setInterval(() => {
                const p = Math.min(1, (performance.now() - t0) / loadMs);
                setProgress(Math.round(p * 100));
                if (p === 1) {
                    clearInterval(id);
                    timer = setTimeout(() => setPhase("move"), 120);
                }
            }, 40);
            return () => {
                clearInterval(id);
                clearTimeout(timer);
            };
        }
        if (phase === "move") {
            const t = setTimeout(() => setPhase("done"), moveMs);
            return () => clearTimeout(t);
        }
    }, [phase, loadMs, moveMs]);

    useEffect(() => {
        if (phase === "done") return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prev;
        };
    }, [phase]);

    return { phase, progress, skip: () => setPhase("move") };
}

export const BootSplash: React.FC<{
    phase: BootPhase;
    progress: number;
    fontClass: string;
    onSkip: () => void;
}> = ({ phase, progress, fontClass, onSkip }) => {
    const show = phase === "wait" || phase === "load";
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="bg"
                    aria-hidden
                    className="fixed inset-0 z-[100] bg-[#f8f8f8]"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.05 }} // the ripple opens the page, so this leaves at once
                />
            )}
            {show && (
                <motion.button
                    key="loader"
                    type="button"
                    onClick={onSkip}
                    aria-label="Skip loading animation"
                    className={`${fontClass} boot-loader-btn fixed inset-x-0 top-[7vh] z-[120] mx-auto w-fit select-none bg-transparent text-center`}
                    style={{ background: "transparent", border: "none", boxShadow: "none" }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.4 }}
                >
                    <span className="block text-[3.5rem] font-normal leading-none tabular-nums text-slate-300 sm:text-[5.5rem]">
                        {progress}
                        <span className="ml-1 text-[0.4em]">%</span>
                    </span>
                    <span className="mt-3 block text-xs tracking-wide text-slate-400 sm:text-sm">
                        Welcome to Danah OS
                    </span>
                </motion.button>
            )}
        </AnimatePresence>
    );
};