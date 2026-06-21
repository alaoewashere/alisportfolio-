"use client";

import { useCallback, useEffect, useRef } from "react";

type Star = {
  bx: number; by: number; z: number;
  r: number; a: number; tp: number; ts: number;
};
type Shooting = {
  x: number; y: number; vx: number; vy: number;
  len: number; life: number; maxLife: number;
};

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef  = useRef<Star[]>([]);
  const shootRef  = useRef<Shooting[]>([]);
  const mouseRef  = useRef({ x: 0.5, y: 0.5 });
  const smRef     = useRef({ x: 0.5, y: 0.5 });
  const animRef   = useRef(0);
  const startRef  = useRef<number | null>(null);
  const WARP_MS   = 1400;

  const buildStars = useCallback(() => {
    const stars: Star[] = [];
    for (let i = 0; i < 200; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: Math.random() * 0.25,
        r: Math.random() * 0.6 + 0.2, a: Math.random() * 0.45 + 0.15,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.5 + 0.1 });
    for (let i = 0; i < 90; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: 0.25 + Math.random() * 0.4,
        r: Math.random() * 1.0 + 0.5, a: Math.random() * 0.55 + 0.25,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.35 + 0.06 });
    for (let i = 0; i < 30; i++)
      stars.push({ bx: Math.random(), by: Math.random(), z: 0.65 + Math.random() * 0.35,
        r: Math.random() * 1.8 + 0.8, a: Math.random() * 0.7 + 0.3,
        tp: Math.random() * Math.PI * 2, ts: Math.random() * 0.2 + 0.04 });
    starsRef.current = stars;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      buildStars();
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: Math.max(0, Math.min(1, e.clientX / window.innerWidth)),
        y: Math.max(0, Math.min(1, e.clientY / window.innerHeight)),
      };
    };
    window.addEventListener("mousemove", onMove);

    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      const now = performance.now();
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      const t = elapsed * 0.001;

      const sm = smRef.current;
      const tm = mouseRef.current;
      sm.x += (tm.x - sm.x) * 0.04;
      sm.y += (tm.y - sm.y) * 0.04;

      const warp = Math.max(0, 1 - elapsed / WARP_MS);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const W = canvas.width, H = canvas.height;

      ctx.fillStyle = "rgb(8,8,8)";
      ctx.fillRect(0, 0, W, H);

      // Mouse spotlight — follows cursor anywhere on page
      const gx = sm.x * W, gy = sm.y * H;
      const spot = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(W, H) * 0.45);
      spot.addColorStop(0,    "rgba(255,255,255,0.05)");
      spot.addColorStop(0.4,  "rgba(255,255,255,0.015)");
      spot.addColorStop(1,    "rgba(255,255,255,0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      // Stars
      for (const s of starsRef.current) {
        const px = (sm.x - 0.5) * s.z * 60;
        const py = (sm.y - 0.5) * s.z * 60;
        let sx = s.bx * W + px;
        let sy = s.by * H + py;

        if (warp > 0) {
          const cx = W * 0.5, cy = H * 0.5;
          sx = sx + (cx - sx) * Math.pow(warp, 1.4);
          sy = sy + (cy - sy) * Math.pow(warp, 1.4);
        }

        const twinkle = Math.sin(t * s.ts * 60 + s.tp);
        const alpha   = Math.max(0, s.a * (0.65 + twinkle * 0.35) * (1 - warp * 0.7));
        const radius  = s.r * (0.75 + s.z * 0.5);

        if (s.z > 0.55) {
          const hR   = radius * 5;
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, hR);
          halo.addColorStop(0, `rgba(255,255,255,${alpha * 0.22})`);
          halo.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = halo;
          ctx.fillRect(sx - hR, sy - hR, hR * 2, hR * 2);
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fill();
      }

      // Warp streaks on entry
      if (warp > 0.02) {
        for (const s of starsRef.current) {
          const cx = W * 0.5, cy = H * 0.5;
          const ex = s.bx * W + (sm.x - 0.5) * s.z * 60;
          const ey = s.by * H + (sm.y - 0.5) * s.z * 60;
          const streakLen = Math.hypot(ex - cx, ey - cy) * warp * 0.9;
          if (streakLen < 4) continue;
          const angle = Math.atan2(ey - cy, ex - cx);
          const x0 = ex - Math.cos(angle) * streakLen;
          const y0 = ey - Math.sin(angle) * streakLen;
          const sg = ctx.createLinearGradient(x0, y0, ex, ey);
          sg.addColorStop(0, "rgba(255,255,255,0)");
          sg.addColorStop(1, `rgba(255,255,255,${s.a * warp * 0.5})`);
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(ex, ey);
          ctx.strokeStyle = sg; ctx.lineWidth = s.r * 0.6; ctx.stroke();
        }
      }

      // Shooting stars
      if (warp === 0 && Math.random() < 0.004 && shootRef.current.length < 3) {
        const angle = Math.PI * (0.12 + Math.random() * 0.22);
        const spd   = 7 + Math.random() * 9;
        shootRef.current.push({
          x: Math.random() * W * 0.75, y: Math.random() * H * 0.35,
          vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd,
          len: 90 + Math.random() * 130, life: 0, maxLife: 55 + Math.random() * 55,
        });
      }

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
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill();
        return s.life < s.maxLife;
      });

      // Soft vignette
      const vig = ctx.createRadialGradient(W/2, H/2, H * 0.25, W/2, H/2, H * 0.85);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.65)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animRef.current);
    };
  }, [buildStars]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
