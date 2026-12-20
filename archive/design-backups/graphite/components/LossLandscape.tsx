"use client";

import { useEffect, useRef } from "react";

/**
 * Live hero visual: a slowly shifting loss surface drawn as topographic contours,
 * with an optimiser running momentum gradient descent across it. The pointer
 * raises a bump in the surface, so visitors can push the optimiser around.
 *
 * Canvas 2D only. Pauses off-screen and in hidden tabs; renders a single still
 * frame for prefers-reduced-motion.
 */

type Well = { u: number; v: number; depth: number; sigma: number; phase: number };

const WELLS: Well[] = [
  { u: 0.74, v: 0.56, depth: -1.0, sigma: 0.17, phase: 0 }, // global basin
  { u: 0.9, v: 0.22, depth: -0.55, sigma: 0.1, phase: 1.7 }, // local minimum (a trap)
  { u: 0.58, v: 0.82, depth: -0.45, sigma: 0.11, phase: 3.1 },
  { u: 0.56, v: 0.28, depth: 0.75, sigma: 0.14, phase: 4.2 }, // ridge
  { u: 0.97, v: 0.78, depth: 0.5, sigma: 0.12, phase: 5.3 },
  { u: 0.82, v: 0.95, depth: 0.35, sigma: 0.09, phase: 2.4 },
];

const LEVELS = 18;
const CELL = 13; // CSS px per marching-squares cell
const FPS = 30;
const TRAIL = 170;

export function LossLandscape() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace";

    let w = 0;
    let h = 0;
    let s = 1; // min(w, h): keeps wells round regardless of aspect ratio
    let mobile = false;
    let cols = 0;
    let rows = 0;
    let grid = new Float32Array(0);
    let t = 0;

    // Pointer bump (in px), eased in and out.
    const pointer = { x: -9999, y: -9999, k: 0, target: 0 };

    // Optimiser state, in s-normalised units.
    const opt = { x: 0, y: 0, vx: 0, vy: 0, step: 0, still: 0, hold: 0 };
    let trail: [number, number][] = [];

    const wellCenter = (wl: Well): [number, number] => {
      const du = Math.sin(t * 0.16 + wl.phase) * 0.035;
      const dv = Math.cos(t * 0.13 + wl.phase) * 0.04;
      let u = wl.u + du;
      if (mobile) u = 0.5 + (u - 0.76) * 2.2; // spread across a narrow screen
      return [(u * w) / s, ((wl.v + dv) * h) / s];
    };

    // Precomputed per frame so the field function stays cheap.
    let centers: [number, number][] = [];

    const field = (X: number, Y: number) => {
      let f = 0;
      for (let i = 0; i < WELLS.length; i++) {
        const dx = X - centers[i][0];
        const dy = Y - centers[i][1];
        const sg = WELLS[i].sigma;
        f += WELLS[i].depth * Math.exp(-(dx * dx + dy * dy) / (2 * sg * sg));
      }
      f += 0.05 * Math.sin(3.1 * X + t * 0.35) * Math.cos(2.6 * Y - t * 0.27);
      if (pointer.k > 0.001) {
        const dx = X - pointer.x / s;
        const dy = Y - pointer.y / s;
        f += 0.55 * pointer.k * Math.exp(-(dx * dx + dy * dy) / (2 * 0.065 * 0.065));
      }
      return f;
    };

    const restart = () => {
      const u = mobile ? 0.1 + Math.random() * 0.8 : 0.52 + Math.random() * 0.45;
      const v = 0.08 + Math.random() * 0.84;
      opt.x = (u * w) / s;
      opt.y = (v * h) / s;
      opt.vx = opt.vy = 0;
      opt.step = opt.still = opt.hold = 0;
      trail = [];
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      s = Math.min(w, h);
      mobile = w < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      grid = new Float32Array((cols + 1) * (rows + 1));
      restart();
    };

    const sampleGrid = () => {
      let min = Infinity;
      let max = -Infinity;
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const v = field((i * CELL) / s, (j * CELL) / s);
          grid[j * (cols + 1) + i] = v;
          if (v < min) min = v;
          if (v > max) max = v;
        }
      }
      return [min, max] as const;
    };

    const drawContours = (min: number, max: number) => {
      const stride = cols + 1;
      for (let k = 1; k < LEVELS; k++) {
        const L = min + ((max - min) * k) / LEVELS;
        const tk = k / LEVELS;
        const index = k % 4 === 0; // heavier "index contour", as on survey maps
        if (tk < 0.3) {
          const a = 0.75 - tk * 1.6;
          ctx.strokeStyle = `rgba(255, 90, 31, ${a.toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(238, 233, 223, ${(index ? 0.2 : 0.09).toFixed(3)})`;
        }
        ctx.lineWidth = index ? 1.1 : 0.7;
        ctx.beginPath();
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const a = grid[j * stride + i];
            const b = grid[j * stride + i + 1];
            const c = grid[(j + 1) * stride + i + 1];
            const d = grid[(j + 1) * stride + i];
            const id = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0);
            if (id === 0 || id === 15) continue;
            const x0 = i * CELL;
            const y0 = j * CELL;
            // Edge points: 0 top, 1 right, 2 bottom, 3 left.
            const pt = (e: number): [number, number] => {
              if (e === 0) return [x0 + ((L - a) / (b - a)) * CELL, y0];
              if (e === 1) return [x0 + CELL, y0 + ((L - b) / (c - b)) * CELL];
              if (e === 2) return [x0 + ((L - d) / (c - d)) * CELL, y0 + CELL];
              return [x0, y0 + ((L - a) / (d - a)) * CELL];
            };
            const seg = (e1: number, e2: number) => {
              const p = pt(e1);
              const q = pt(e2);
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };
            switch (id) {
              case 1: case 14: seg(3, 2); break;
              case 2: case 13: seg(2, 1); break;
              case 3: case 12: seg(3, 1); break;
              case 4: case 11: seg(0, 1); break;
              case 6: case 9: seg(0, 2); break;
              case 7: case 8: seg(3, 0); break;
              case 5: seg(3, 0); seg(2, 1); break;
              case 10: seg(3, 2); seg(0, 1); break;
            }
          }
        }
        ctx.stroke();
      }

      // Fade the surface out behind the headline on wide screens.
      ctx.globalCompositeOperation = "destination-in";
      const g = ctx.createLinearGradient(0, 0, w, 0);
      if (mobile) {
        g.addColorStop(0, "rgba(0,0,0,0.55)");
        g.addColorStop(1, "rgba(0,0,0,0.55)");
      } else {
        g.addColorStop(0, "rgba(0,0,0,0)");
        g.addColorStop(0.36, "rgba(0,0,0,0.08)");
        g.addColorStop(0.62, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,1)");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    };

    const stepOptimiser = () => {
      if (opt.hold > 0) {
        opt.hold--;
        if (opt.hold === 0) restart();
        return;
      }
      const e = 0.002;
      const gx = (field(opt.x + e, opt.y) - field(opt.x - e, opt.y)) / (2 * e);
      const gy = (field(opt.x, opt.y + e) - field(opt.x, opt.y - e)) / (2 * e);
      const lr = 0.00042;
      const momentum = 0.9;
      opt.vx = momentum * opt.vx - lr * gx;
      opt.vy = momentum * opt.vy - lr * gy;
      opt.x += opt.vx;
      opt.y += opt.vy;
      opt.step++;
      trail.push([opt.x * s, opt.y * s]);
      if (trail.length > TRAIL) trail.shift();

      const speed = Math.hypot(opt.vx, opt.vy);
      opt.still = speed < 0.00035 ? opt.still + 1 : 0;
      const out = opt.x * s < -40 || opt.x * s > w + 40 || opt.y * s < -40 || opt.y * s > h + 40;
      if (out) restart();
      else if (opt.still > 24 || opt.step > 1100) opt.hold = FPS * 3;
    };

    const drawOptimiser = (min: number) => {
      // On narrow screens the optimiser runs behind body text: keep it quiet and unlabelled.
      ctx.globalAlpha = mobile ? 0.4 : 1;
      // Trail, fading towards its tail.
      for (let i = 1; i < trail.length; i++) {
        const a = (i / trail.length) * 0.85;
        ctx.strokeStyle = `rgba(255, 154, 107, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(trail[i - 1][0], trail[i - 1][1]);
        ctx.lineTo(trail[i][0], trail[i][1]);
        ctx.stroke();
      }

      const px = opt.x * s;
      const py = opt.y * s;
      const converged = opt.hold > 0;

      if (converged) {
        const p = 1 - opt.hold / (FPS * 3);
        ctx.strokeStyle = `rgba(255, 90, 31, ${(1 - p).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 6 + p * 42, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshair ticks + marker.
      ctx.strokeStyle = "rgba(238, 233, 223, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px - 14, py);
      ctx.lineTo(px - 7, py);
      ctx.moveTo(px + 7, py);
      ctx.lineTo(px + 14, py);
      ctx.moveTo(px, py - 14);
      ctx.lineTo(px, py - 7);
      ctx.moveTo(px, py + 7);
      ctx.lineTo(px, py + 14);
      ctx.stroke();
      ctx.fillStyle = "#ff5a1f";
      ctx.fillRect(px - 3, py - 3, 6, 6);

      if (mobile) {
        ctx.globalAlpha = 1;
        return;
      }

      // Readout.
      const loss = Math.max(0, field(opt.x, opt.y) - min);
      ctx.font = `10.5px ${mono}`;
      ctx.fillStyle = "rgba(238, 233, 223, 0.72)";
      const label = converged
        ? `converged · step ${String(opt.step).padStart(4, "0")}`
        : `step ${String(opt.step).padStart(4, "0")} · loss ${loss.toFixed(3)}`;
      const tx = px + 20 + ctx.measureText(label).width > w - 8 ? px - 20 - ctx.measureText(label).width : px + 20;
      ctx.fillText(label, tx, py - 10);
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.k += (pointer.target - pointer.k) * 0.08;
      centers = WELLS.map(wellCenter);
      const [min, max] = sampleGrid();
      drawContours(min, max);
      drawOptimiser(min);
    };

    resize();

    if (reduce) {
      // Still frame: let the optimiser travel part-way so the path reads.
      centers = WELLS.map(wellCenter);
      for (let i = 0; i < 140; i++) stepOptimiser();
      opt.hold = 0;
      frame();
      const ro = new ResizeObserver(() => {
        resize();
        centers = WELLS.map(wellCenter);
        for (let i = 0; i < 140; i++) stepOptimiser();
        frame();
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }

    let raf = 0;
    let last = 0;
    let visible = true;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      if (now - last < 1000 / FPS) return;
      last = now;
      t += 1 / FPS;
      centers = WELLS.map(wellCenter);
      stepOptimiser();
      frame();
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.target = inside ? 1 : 0;
    };
    const onLeave = () => (pointer.target = 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />;
}
