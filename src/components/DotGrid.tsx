"use client";

import { useEffect, useRef } from "react";

const GAP = 24;
const REACH = 190; // how far the cursor bends the grid, in px
const PUSH = 36;
const RIPPLE_SPEED = 0.62; // px per ms
const RIPPLE_LIFE = 1500;
const LEVELS = 8;

/** Draws only while something is changing: at rest, off screen, or with reduced motion, there is no loop. */
export function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const area = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const cursor = { x: 0, y: 0, tx: 0, ty: 0, on: 0, target: 0 };
    let ripples: { x: number; y: number; t: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      // One path per brightness level keeps this to a few fills a frame.
      const paths = Array.from({ length: LEVELS + 1 }, () => new Path2D());
      const offset = (width % GAP) / 2;
      for (let gy = GAP / 2; gy < height; gy += GAP) {
        for (let gx = offset; gx <= width; gx += GAP) {
          let x = gx;
          let y = gy;
          let glow = 0;

          const dx = gx - cursor.x;
          const dy = gy - cursor.y;
          const d = Math.hypot(dx, dy);
          if (cursor.on > 0.004 && d < REACH * 2.4) {
            const r = d / REACH;
            const fall = Math.exp(-2 * r * r) * cursor.on;
            const push = (PUSH * 2.4 * r * fall) / (d || 1);
            x += dx * push;
            y += dy * push;
            glow = fall;
          }
          for (const ripple of ripples) {
            const age = now - ripple.t;
            const rx = gx - ripple.x;
            const ry = gy - ripple.y;
            const rd = Math.hypot(rx, ry);
            const band = (rd - age * RIPPLE_SPEED) / 60;
            if (Math.abs(band) > 2.5) continue;
            const wave = Math.exp(-band * band) * (1 - age / RIPPLE_LIFE) ** 2;
            x += (rx / (rd || 1)) * wave * 16;
            y += (ry / (rd || 1)) * wave * 16;
            glow = Math.max(glow, wave);
          }

          const size = 1.5 + glow * 1.3;
          paths[Math.round(Math.min(glow, 1) * LEVELS)].rect(x - size / 2, y - size / 2, size, size);
        }
      }
      paths.forEach((path, i) => {
        ctx.fillStyle = `rgb(163 169 181 / ${0.4 + (i / LEVELS) * 0.6})`;
        ctx.fill(path);
      });
    };

    const tick = (now: number) => {
      const ease = 1 - Math.exp(-Math.min(now - last, 50) / 90);
      last = now;
      cursor.x += (cursor.tx - cursor.x) * ease;
      cursor.y += (cursor.ty - cursor.y) * ease;
      cursor.on += (cursor.target - cursor.on) * ease;
      ripples = ripples.filter((r) => now - r.t < RIPPLE_LIFE);
      draw(now);
      const moving =
        Math.hypot(cursor.tx - cursor.x, cursor.ty - cursor.y) > 0.1 ||
        Math.abs(cursor.target - cursor.on) > 0.004 ||
        ripples.length > 0;
      frame = moving && visible ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      if (frame || !visible || still.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      draw(performance.now());
    };

    const at = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      return { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const { x, y } = at(e);
      // Arrive at the cursor instead of sliding in from the last place it left.
      if (cursor.on < 0.02) Object.assign(cursor, { x, y });
      Object.assign(cursor, { tx: x, ty: y, target: 1 });
      wake();
    };
    const leave = () => {
      cursor.target = 0;
      wake();
    };
    // `click`, so a touch that starts a scroll does not ripple.
    const click = (e: MouseEvent) => {
      if (still.matches || (e.target as Element).closest("a, button")) return;
      ripples.push({ ...at(e), t: performance.now() });
      wake();
    };

    const resizer = new ResizeObserver(resize);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    resizer.observe(canvas);
    watcher.observe(canvas);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("click", click);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("click", click);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 -z-1 size-full mask-[linear-gradient(#000_55%,transparent)]"
    />
  );
}
