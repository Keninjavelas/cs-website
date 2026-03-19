"use client";

import { useEffect, useRef } from "react";

const TRAIL_LENGTH = 12;
const COLORS = ["#38bdf8", "#0ea5e9", "#7dd3fc", "#bae6fd"];

interface Particle {
  x: number;
  y: number;
  alpha: number;
  size: number;
  color: string;
  el: HTMLDivElement;
}

export default function CursorTrail() {
  const particlesRef = useRef<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number>(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (prefersReduced || isTouch) return;

    const container = containerRef.current!;

    // Pre-create particle elements
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      const el = document.createElement("div");
      el.style.cssText = `
        position:fixed;pointer-events:none;border-radius:50%;
        transform:translate(-50%,-50%);will-change:transform,opacity;
        transition:none;z-index:99998;
      `;
      container.appendChild(el);
      particlesRef.current.push({
        x: -999, y: -999, alpha: 0,
        size: 3 + (TRAIL_LENGTH - i) * 0.3,
        color: COLORS[i % COLORS.length],
        el,
      });
    }

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const animate = () => {
      frameRef.current++;
      // Spawn new particle every 2 frames
      if (frameRef.current % 2 === 0) {
        const p = particlesRef.current[frameRef.current % TRAIL_LENGTH];
        p.x = mouseRef.current.x;
        p.y = mouseRef.current.y;
        p.alpha = 0.7;
      }

      particlesRef.current.forEach((p) => {
        p.alpha *= 0.88;
        p.el.style.left = `${p.x}px`;
        p.el.style.top = `${p.y}px`;
        p.el.style.width = `${p.size}px`;
        p.el.style.height = `${p.size}px`;
        p.el.style.background = p.color;
        p.el.style.opacity = String(p.alpha);
        p.el.style.boxShadow = p.alpha > 0.2 ? `0 0 ${p.size * 2}px ${p.color}` : "none";
      });

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" />;
}
