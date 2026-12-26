"use client";

import React, { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; born: number; life: number; size: number; c: number; star: boolean; seed: number };

const COLORS = ["255,226,160", "255,170,205", "255,255,255", "255,205,230"];

/** A wandering wish-light that sheds stardust, swirls around the flower, then blooms. */
export const WishTrail: React.FC<{ duration: number }> = ({ duration }) => {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current!;
        const ctx = canvas.getContext("2d")!;
        const w = window.innerWidth, h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);
        const small = Math.min(1, w / 900);

        // pre-drawn soft glow per color (much cheaper than shadowBlur)
        const glow = COLORS.map((c) => {
            const s = document.createElement("canvas");
            s.width = s.height = 64;
            const g = s.getContext("2d")!;
            const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
            grad.addColorStop(0, `rgba(${c},1)`);
            grad.addColorStop(0.15, `rgba(${c},0.75)`);
            grad.addColorStop(0.45, `rgba(${c},0.14)`);
            grad.addColorStop(1, `rgba(${c},0)`);
            g.fillStyle = grad;
            g.fillRect(0, 0, 64, 64);
            return s;
        });

        const fx = w / 2, fy = h * 0.52; // where the flower blooms
        const path = (p: number): [number, number] => {
            if (p < 0.6) {
                const t = p / 0.6, u = 1 - t;
                const bz = (a: number, b: number, c: number, d: number) =>
                    u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
                return [bz(-0.08 * w, 0.18 * w, 0.92 * w, fx + 0.26 * w), bz(0.88 * h, 0.08 * h, 0.14 * h, fy)];
            }
            const q = (p - 0.6) / 0.4;
            const a = q * Math.PI * 3;
            const R = 0.26 * w * (1 - q);
            return [fx + R * Math.cos(a), fy + R * 0.55 * Math.sin(a)];
        };

        const parts: P[] = [];
        const rand = (a: number, b: number) => a + Math.random() * (b - a);
        const add = (x: number, y: number, vx: number, vy: number, now: number, life: number, size: number) =>
            parts.push({ x, y, vx, vy, born: now, life, size, c: (Math.random() * COLORS.length) | 0, star: Math.random() < 0.07, seed: Math.random() * 9 });

        const t0 = performance.now();
        for (let i = 0; i < 90; i++) add(rand(0, w), rand(0, h), rand(-4, 10), rand(-10, -2), t0 - rand(0, 2000), 8, rand(0.6, 2));

        let last = t0, prev = 0, burst = false, raf = 0;
        const frame = (now: number) => {
            raf = requestAnimationFrame(frame);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            const raw = Math.min(1, (now - t0) / (duration * 0.9));
            const p = raw * raw * (3 - 2 * raw) * 0.5 + raw * 0.5;
            const head = path(p);

            if (raw < 1) {
                const n = Math.round(14 * small) + 5;
                for (let i = 0; i < n; i++) {
                    const [x, y] = path(prev + (p - prev) * Math.random());
                    const spread = Math.pow(Math.random(), 3) * 36 * (Math.random() < 0.5 ? -1 : 1);
                    add(x + spread * 0.4, y + spread, rand(-14, 26), rand(-18, 14), now, rand(0.8, 2.4), rand(0.6, 2.6));
                }
            } else if (!burst) {
                burst = true;
                for (let i = 0; i < 260 * small + 60; i++) {
                    const a = rand(0, Math.PI * 2), v = rand(30, 320) * small + 20;
                    add(fx, fy, Math.cos(a) * v, Math.sin(a) * v * 0.75, now, rand(0.9, 2), rand(0.8, 3));
                }
            }
            prev = p;

            ctx.clearRect(0, 0, w, h);
            ctx.globalCompositeOperation = "lighter";
            for (let i = parts.length - 1; i >= 0; i--) {
                const q = parts[i];
                const age = (now - q.born) / 1000 / q.life;
                if (age >= 1) {
                    parts.splice(i, 1);
                    continue;
                }
                // wind: a gentle breeze with a slow curl
                q.vx += (Math.sin(now / 900 + q.y / 110) * 26 + 6) * dt;
                q.vy += (Math.cos(now / 1100 + q.x / 130) * 22 - 7) * dt;
                q.vx *= 0.985;
                q.vy *= 0.985;
                q.x += q.vx * dt;
                q.y += q.vy * dt;
                const a = Math.sin(Math.PI * Math.min(1, age * 0.9 + 0.1)) * (0.65 + 0.35 * Math.sin(now / 120 + q.seed * 7));
                const s = q.size * 7;
                ctx.globalAlpha = Math.max(0, a);
                ctx.drawImage(glow[q.c], q.x - s / 2, q.y - s / 2, s, s);
                if (q.star) {
                    const l = q.size * 6 * a;
                    ctx.fillStyle = `rgb(${COLORS[q.c]})`;
                    ctx.fillRect(q.x - l, q.y - 0.4, l * 2, 0.8);
                    ctx.fillRect(q.x - 0.4, q.y - l, 0.8, l * 2);
                }
            }
            if (raw < 1) {
                ctx.globalAlpha = 1;
                ctx.drawImage(glow[0], head[0] - 34, head[1] - 34, 68, 68);
                ctx.drawImage(glow[2], head[0] - 14, head[1] - 14, 28, 28);
            }
            ctx.globalAlpha = 1;
        };
        raf = requestAnimationFrame(frame);
        return () => cancelAnimationFrame(raf);
    }, [duration]);

    return <canvas ref={ref} aria-hidden className="h-full w-full" />;
};