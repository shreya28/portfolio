"use client";

import { useEffect, useRef } from "react";

/**
 * Live hero visual: a (2,3) torus knot rendered as shaded ASCII characters.
 * Each frame samples the knot's tube surface, rotates it, z-buffers it into a
 * character grid and shades each cell by its lighting. The pointer tilts it.
 *
 * Canvas 2D only. Pauses off-screen and in hidden tabs; renders a still frame
 * for prefers-reduced-motion.
 */

const RAMP = " .,:;-=+*ox%#@";
const FPS = 30;
const T_STEPS = 720;
const PHI_STEPS = 34;
const P = 2;
const Q = 3;

export function AsciiSculpture() {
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
    let fontPx = 12;
    let cw = 7.2;
    let ch = 13;
    let cols = 0;
    let rows = 0;
    let lum = new Float32Array(0);
    let zbuf = new Float32Array(0);

    // Precompute the knot surface once: position + normal per sample.
    const N = T_STEPS * PHI_STEPS;
    const px = new Float32Array(N);
    const py = new Float32Array(N);
    const pz = new Float32Array(N);
    const nx = new Float32Array(N);
    const ny = new Float32Array(N);
    const nz = new Float32Array(N);
    {
      const R = 1.0;
      const a = 0.42;
      const tube = 0.2;
      const curve = (t: number) => {
        const r = R + a * Math.cos(Q * t);
        return [r * Math.cos(P * t), r * Math.sin(P * t), a * Math.sin(Q * t)] as const;
      };
      let k = 0;
      for (let i = 0; i < T_STEPS; i++) {
        const t = (i / T_STEPS) * Math.PI * 2;
        const c = curve(t);
        const c2 = curve(t + 0.001);
        let tx = c2[0] - c[0], ty = c2[1] - c[1], tz = c2[2] - c[2];
        const tl = Math.hypot(tx, ty, tz);
        tx /= tl; ty /= tl; tz /= tl;
        // Frame: N = normalize(T × up), B = T × N, with up = z.
        let ax = ty, ay = -tx, az = 0;
        const al = Math.hypot(ax, ay, az) || 1;
        ax /= al; ay /= al; az /= al;
        const bx = ty * az - tz * ay;
        const by = tz * ax - tx * az;
        const bz = tx * ay - ty * ax;
        for (let j = 0; j < PHI_STEPS; j++) {
          const phi = (j / PHI_STEPS) * Math.PI * 2;
          const cs = Math.cos(phi);
          const sn = Math.sin(phi);
          const mx = cs * ax + sn * bx;
          const my = cs * ay + sn * by;
          const mz = cs * az + sn * bz;
          px[k] = c[0] + tube * mx;
          py[k] = c[1] + tube * my;
          pz[k] = c[2] + tube * mz;
          nx[k] = mx;
          ny[k] = my;
          nz[k] = mz;
          k++;
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontPx = w < 768 ? 9 : 11;
      ctx.font = `${fontPx}px ${mono}`;
      cw = ctx.measureText("M").width || fontPx * 0.6;
      ch = fontPx * 1.08;
      cols = Math.floor(w / cw);
      rows = Math.floor(h / ch);
      lum = new Float32Array(cols * rows);
      zbuf = new Float32Array(cols * rows);
    };

    let rotA = 0.6;
    let rotB = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    const render = () => {
      lum.fill(-1);
      zbuf.fill(0);
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;
      // Spin in-plane (Z) so the three lobes stay readable; wobble about X and Y.
      const Z = rotB;
      const A = 0.55 + Math.sin(rotA) * 0.35 + tilt.y * 0.5;
      const B = Math.sin(rotA * 0.7) * 0.4 + tilt.x * 0.6;
      const cZ = Math.cos(Z), sZ = Math.sin(Z);
      const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
      // Light from upper-left, towards the viewer.
      const Lx = -0.45, Ly = -0.6, Lz = -0.66;
      const scale = Math.min(cols * cw, rows * ch) * 0.25;
      const cx = (cols * cw) * 0.55;
      const cy = (rows * ch) * 0.46;
      const dist = 4.2;

      const rot = (x: number, y: number, z: number) => {
        const x0 = x * cZ - y * sZ;
        const y0 = x * sZ + y * cZ;
        const y1 = y0 * cA - z * sA;
        const z1 = y0 * sA + z * cA;
        return [x0 * cB + z1 * sB, y1, -x0 * sB + z1 * cB] as const;
      };

      for (let k = 0; k < N; k++) {
        const [x2, y2, z2] = rot(px[k], py[k], pz[k]);
        const ooz = 1 / (z2 + dist);
        const sx = cx + x2 * scale * ooz * dist;
        const sy = cy + y2 * scale * ooz * dist;
        const col = (sx / cw) | 0;
        const row = (sy / ch) | 0;
        if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
        const idx = row * cols + col;
        if (ooz <= zbuf[idx]) continue;
        zbuf[idx] = ooz;
        const [nx2, ny2, nz2] = rot(nx[k], ny[k], nz[k]);
        lum[idx] = nx2 * Lx + ny2 * Ly + nz2 * Lz;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.font = `${fontPx}px ${mono}`;
      ctx.textBaseline = "top";
      const top = RAMP.length - 1;
      for (let r = 0; r < rows; r++) {
        let dim = "";
        let bright = "";
        let any = false;
        for (let c = 0; c < cols; c++) {
          const l = lum[r * cols + c];
          if (l < -0.5) {
            dim += " ";
            bright += " ";
            continue;
          }
          any = true;
          const v = Math.max(0, Math.min(1, (l + 0.25) / 1.25));
          const chr = RAMP[Math.max(1, Math.round(v * top))];
          if (v > 0.68) {
            bright += chr;
            dim += " ";
          } else {
            dim += chr;
            bright += " ";
          }
        }
        if (!any) continue;
        const y = r * ch;
        ctx.fillStyle = "rgba(232, 230, 214, 0.42)";
        ctx.fillText(dim, 0, y);
        ctx.fillStyle = "#c6f432";
        ctx.fillText(bright, 0, y);
      }
    };

    resize();

    if (reduce) {
      render();
      const ro = new ResizeObserver(() => {
        resize();
        render();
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
      rotA += 0.012;
      rotB += 0.009;
      render();
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />;
}
