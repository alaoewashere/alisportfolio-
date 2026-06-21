"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";

/* --------------------------------------------------------------------------
 * SPACE CANVAS — parallax stars · shooting stars · warp entry · mouse glow
 * -------------------------------------------------------------------------- */

type Star = {
  bx: number;   // base x (0–1)
  by: number;   // base y (0–1)
  z: number;    // depth 0=far 1=near — drives parallax strength
  r: number;    // base radius
  a: number;    // base alpha
  tp: number;   // twinkle phase
  ts: number;   // twinkle speed
};

type Shooting = {
  x: number; y: number;
  vx: number; vy: number;
  len: number;
  life: number; maxLife: number;
};

function SpaceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef  = useRef<HTMLDivElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootRef = useRef<Shooting[]>([]);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const smRef    = useRef({ x: 0.5, y: 0.5 }); // smoothed mouse
  const animRef   = useRef(0);
  const tRef      = useRef(0);
  const warpRef   = useRef(1); // 1=full warp pull, animates to 0
  const startRef  = useRef<number | null>(null); // wall-clock start for time-based warp
  const WARP_MS   = 1400; // warp completes in 1.4 real seconds

  const buildStars = useCallback(() => {
    const stars: Star[] = [];
    // far layer — many, tiny, slow parallax
    for (let i = 0; i < 200; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: Math.random() * 0.25,
        r: Math.random() * 0.6 + 0.2, a: Math.random() * 0.45 + 0.15,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.5 + 0.1 });
    // mid layer
    for (let i = 0; i < 90; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: 0.25 + Math.random() * 0.4,
        r: Math.random() * 1.0 + 0.5, a: Math.random() * 0.55 + 0.25,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.35 + 0.06 });
    // near layer — few, large, strong parallax + glow halo
    for (let i = 0; i < 30; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: 0.65 + Math.random() * 0.35,
        r: Math.random() * 1.8 + 0.8, a: Math.random() * 0.7 + 0.3,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.2 + 0.04 });
    starsRef.current = stars;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap   = wrapRef.current;
    if (!canvas || !wrap) return;

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width  = Math.floor(width);
      canvas.height = Math.floor(height);
      buildStars();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      mouseRef.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left)  / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top)   / rect.height)),
      };
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      const now = performance.now();
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      tRef.current = elapsed * 0.001; // seconds (real time)
      const t = tRef.current;

      // Smooth mouse
      const sm = smRef.current;
      const tm = mouseRef.current;
      sm.x += (tm.x - sm.x) * 0.045;
      sm.y += (tm.y - sm.y) * 0.045;

      // Warp decay — time-based: always 1.4s regardless of framerate
      warpRef.current = Math.max(0, 1 - elapsed / WARP_MS);
      const warp = warpRef.current;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const W = canvas.width, H = canvas.height;

      // Background
      ctx.fillStyle = "rgb(8,8,8)";
      ctx.fillRect(0, 0, W, H);

      // Mouse spotlight
      const gx = sm.x * W, gy = sm.y * H;
      const spotR = Math.min(W, H) * 0.42;
      const spot = ctx.createRadialGradient(gx, gy, 0, gx, gy, spotR);
      spot.addColorStop(0,   "rgba(255,255,255,0.055)");
      spot.addColorStop(0.45,"rgba(255,255,255,0.018)");
      spot.addColorStop(1,   "rgba(255,255,255,0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      // Nebula — soft static cloud near mouse
      const neb = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(W, H) * 0.22);
      neb.addColorStop(0, "rgba(200,200,255,0.018)");
      neb.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, W, H);

      // Stars
      for (const s of starsRef.current) {
        const px = (sm.x - 0.5) * s.z * 70;
        const py = (sm.y - 0.5) * s.z * 70;

        let sx = s.bx * W + px;
        let sy = s.by * H + py;

        // Warp: pull stars toward center, then release
        if (warp > 0) {
          const cx = W * 0.5, cy = H * 0.5;
          sx = sx + (cx - sx) * Math.pow(warp, 1.4);
          sy = sy + (cy - sy) * Math.pow(warp, 1.4);
        }

        const twinkle = Math.sin(t * s.ts * 60 + s.tp);
        const alpha   = Math.max(0, s.a * (0.65 + twinkle * 0.35) * (1 - warp * 0.7));
        const radius  = s.r * (0.75 + s.z * 0.5);

        // Glow halo for near stars
        if (s.z > 0.55) {
          const haloR = radius * 5;
          const halo  = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloR);
          halo.addColorStop(0, `rgba(255,255,255,${alpha * 0.22})`);
          halo.addColorStop(1,  "rgba(255,255,255,0)");
          ctx.fillStyle = halo;
          ctx.fillRect(sx - haloR, sy - haloR, haloR * 2, haloR * 2);
        }

        // Star dot
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }

      // Warp speed streaks on entry
      if (warp > 0.02) {
        for (const s of starsRef.current) {
          const cx = W * 0.5, cy = H * 0.5;
          const ex = s.bx * W + (sm.x - 0.5) * s.z * 70;
          const ey = s.by * H + (sm.y - 0.5) * s.z * 70;
          const streakLen = Math.hypot(ex - cx, ey - cy) * warp * 0.9;
          if (streakLen < 4) continue;
          const angle = Math.atan2(ey - cy, ex - cx);
          const x0 = ex - Math.cos(angle) * streakLen;
          const y0 = ey - Math.sin(angle) * streakLen;
          const sg = ctx.createLinearGradient(x0, y0, ex, ey);
          sg.addColorStop(0, "rgba(255,255,255,0)");
          sg.addColorStop(1, `rgba(255,255,255,${s.a * warp * 0.5})`);
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = sg;
          ctx.lineWidth = s.r * 0.6;
          ctx.stroke();
        }
      }

      // Spawn shooting stars (only after warp done)
      if (warp === 0 && Math.random() < 0.0045 && shootRef.current.length < 3) {
        const angle = Math.PI * (0.12 + Math.random() * 0.22);
        const spd   = 7 + Math.random() * 9;
        shootRef.current.push({
          x: Math.random() * W * 0.75,
          y: Math.random() * H * 0.45,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          len: 90 + Math.random() * 130,
          life: 0, maxLife: 55 + Math.random() * 55,
        });
      }

      // Draw shooting stars
      shootRef.current = shootRef.current.filter(s => {
        s.x += s.vx; s.y += s.vy; s.life++;
        const p = s.life / s.maxLife;
        const a = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
        const spd = Math.hypot(s.vx, s.vy);
        const tx = s.x - (s.vx / spd) * s.len;
        const ty = s.y - (s.vy / spd) * s.len;
        const sg = ctx.createLinearGradient(tx, ty, s.x, s.y);
        sg.addColorStop(0,    "rgba(255,255,255,0)");
        sg.addColorStop(0.65, `rgba(255,255,255,${a * 0.35})`);
        sg.addColorStop(1,    `rgba(255,255,255,${a * 0.95})`);
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = sg; ctx.lineWidth = 1.6; ctx.stroke();
        // sparkle tip
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill();
        return s.life < s.maxLife;
      });

      // Vignette
      const vig = ctx.createRadialGradient(W/2, H/2, H * 0.28, W/2, H/2, H * 0.88);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.72)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animRef.current);
    };
  }, [buildStars]);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

/* --------------------------------------------------------------------------
 * HERO COMPONENT
 * -------------------------------------------------------------------------- */

interface PixelHeroProps {
  word1?: string;
  word2?: string;
  description?: string;
  primaryCta?: string;
  primaryCtaMobile?: string;
  secondaryCta?: string;
  secondaryCtaMobile?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  githubUrl?: string;
}

export function PixelHero({
  word1 = "Ali",
  word2 = "Hussen.",
  description = "Full-stack developer. I build mobile apps, web platforms, AI agents, and the automation systems that make them run.",
  primaryCta = "View My Work",
  primaryCtaMobile = "My Work",
  secondaryCta = "GitHub",
  secondaryCtaMobile = "GitHub",
  onPrimaryClick,
  onSecondaryClick,
  githubUrl = "https://github.com",
}: PixelHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative w-full min-h-[100dvh] flex flex-col justify-between md:justify-center md:gap-8 py-8 md:py-0 px-4 sm:px-6 overflow-hidden select-none isolate">

      {/* Space background is global (fixed) — hero is transparent */}

      {/* Label + name */}
      <div
        className={cn(
          "flex flex-col items-center text-center mt-24 sm:mt-0 order-1 pointer-events-none z-10 transition-all duration-700",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{ transitionDelay: "200ms" }}
      >
        <span className="font-mono text-white/50 text-[11px] sm:text-[13px] tracking-[0.18em] uppercase mb-6 sm:mb-8">
          &lt; Full-Stack Engineer &amp; AI Builder /&gt;
        </span>

        <h1 className="tahoe-glass-text flex flex-row items-baseline justify-center gap-2 sm:gap-5 flex-wrap text-[3.2rem] xs:text-[3.8rem] sm:text-7xl md:text-8xl lg:text-[10rem] leading-none px-2">
          <span className="font-display font-extrabold tracking-tight">{word1}</span>
          <span className="font-display font-extrabold tracking-tighter">{word2}</span>
        </h1>

        <p className="mt-6 sm:mt-8 font-body font-light text-sm sm:text-lg md:text-xl text-white/50 max-w-xs sm:max-w-md md:max-w-xl leading-relaxed px-2">
          {description}
        </p>
      </div>

      {/* CTAs */}
      <div
        className={cn(
          "pointer-events-auto flex flex-row items-center justify-center gap-3 order-2 z-10 transition-all duration-700",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
        style={{ transitionDelay: "420ms" }}
      >
        <button
          onClick={onPrimaryClick}
          className="inline-flex h-11 md:h-13 items-center justify-center gap-2 rounded-xl bg-white px-5 md:px-8 text-xs md:text-sm font-semibold text-black font-sans shadow-[0_0_28px_rgba(255,255,255,0.18)] transition-all duration-200 hover:scale-[1.04] hover:shadow-[0_0_48px_rgba(255,255,255,0.3)] active:scale-[0.97] cursor-pointer"
        >
          <span className="inline md:hidden">{primaryCtaMobile}</span>
          <span className="hidden md:inline">{primaryCta}</span>
          <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
        </button>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSecondaryClick}
          className="inline-flex h-11 md:h-13 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 md:px-8 text-xs md:text-sm font-semibold text-white/70 font-sans backdrop-blur-md transition-all duration-200 hover:scale-[1.04] hover:border-white/40 hover:text-white active:scale-[0.97] cursor-pointer"
        >
          <Github className="w-3.5 h-3.5 md:w-4 md:h-4" />
          <span className="inline md:hidden">{secondaryCtaMobile}</span>
          <span className="hidden md:inline">{secondaryCta}</span>
        </a>
      </div>

      {/* Scroll hint */}
      <div
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none transition-all duration-700",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        style={{ transitionDelay: "900ms" }}
      >
        <span className="font-mono text-white/30 text-[10px] tracking-[0.18em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </div>
  );
}
