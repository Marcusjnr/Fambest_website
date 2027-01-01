"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import oil from "@/images/oil.jpg";

// Slow drips along the lower edge: where they hang, how long, how wide.
const drips = [
  { x: 0.09, len: 0.55, w: 30 },
  { x: 0.21, len: 1, w: 40 },
  { x: 0.34, len: 0.35, w: 26 },
  { x: 0.63, len: 0.7, w: 34 },
  { x: 0.71, len: 0.28, w: 24 },
  { x: 0.9, len: 0.88, w: 38 },
];

const TOP = 64;
const BOTTOM = 150;

function oilPath(w: number, h: number, time: number, push: number, progress: number) {
  const small = w < 700 ? 0.62 : 1;
  const step = 8;
  const n = Math.ceil(w / step);
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = Math.min(w, i * step);
    const u = x / w;
    const y =
      TOP * 0.5 +
      Math.sin(u * 5.2 + time * 0.5) * 13 +
      Math.sin(u * 11 - time * 0.34) * 6 +
      Math.sin(u * Math.PI * 2.2 + 0.6) * push * 0.5;
    pts.push(`${x.toFixed(1)} ${Math.max(0, y).toFixed(1)}`);
  }
  for (let i = n; i >= 0; i--) {
    const x = Math.min(w, i * step);
    const u = x / w;
    let y = h - BOTTOM + Math.sin(u * 6 + time * 0.4) * 9 + Math.sin(u * Math.PI * 1.7) * push * 0.4;
    for (const d of drips) {
      const s = (x - d.x * w) / (d.w * small);
      if (Math.abs(s) > 2.6) continue;
      const reach = d.len * (22 + 104 * progress) + push * 0.25 * d.len;
      y += Math.max(0, reach) * (0.72 * Math.exp(-(s * s * s * s)) + 0.28 * Math.exp(-s * s * 0.7));
    }
    pts.push(`${x.toFixed(1)} ${Math.min(h, y).toFixed(1)}`);
  }
  return `path("M${pts.join("L")}Z")`;
}

export function OilBand({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = el.offsetWidth;
    let h = el.offsetHeight;
    let frame = 0;
    let push = 0;
    let velocity = 0;
    let lastY = window.scrollY;
    let last = performance.now();

    const progress = () => {
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (r.height + window.innerHeight * 0.35);
      return Math.min(1, Math.max(0, p));
    };
    const draw = (time: number) => {
      el.style.clipPath = oilPath(w, h, time, push, still ? 0.8 : progress());
    };
    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      const moved = Math.max(-60, Math.min(60, y - lastY));
      lastY = y;
      // A heavy, well damped spring, because oil is not water.
      velocity += (-moved * 9 - push * 26 - velocity * 5.5) * dt * 3;
      push = Math.max(-46, Math.min(46, push + velocity * dt * 3));
      draw(now / 1000);
      frame = requestAnimationFrame(tick);
    };

    const size = new ResizeObserver(() => {
      w = el.offsetWidth;
      h = el.offsetHeight;
      draw(performance.now() / 1000);
    });
    size.observe(el);

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        last = performance.now();
        lastY = window.scrollY;
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="relative isolate bg-[#8f1420] text-white">
      <Image
        src={oil}
        alt="A wide basin of deep red palm oil with brass measuring bowls resting in it"
        fill
        sizes="100vw"
        placeholder="blur"
        className="-z-10 object-cover object-[22%_50%] md:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#7d0f1a]/85 via-[#7d0f1a]/45 to-transparent md:bg-linear-to-l" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-linear-to-t from-[#7d0f1a] from-45% to-transparent" />
      {children}
    </div>
  );
}
