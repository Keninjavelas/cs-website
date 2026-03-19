"use client";

import { useEffect, useRef, ReactNode } from "react";

interface HeroParallaxProps {
  children: ReactNode;
}

// Floating orb positions: [x%, y%, size, opacity, speed multiplier]
const ORBS = [
  { x: 15, y: 20, size: 280, opacity: 0.06, speed: 0.018 },
  { x: 80, y: 15, size: 200, opacity: 0.05, speed: 0.025 },
  { x: 70, y: 70, size: 320, opacity: 0.04, speed: 0.012 },
  { x: 10, y: 75, size: 160, opacity: 0.07, speed: 0.022 },
  { x: 50, y: 45, size: 120, opacity: 0.04, speed: 0.03 },
];

// Particle grid dots — deterministic values (no Math.random) to avoid hydration mismatch
const PARTICLES = Array.from({ length: 60 }, (_, i) => {
  // Use a simple deterministic pseudo-random based on index
  const seed1 = ((i * 2654435761) >>> 0) / 0xFFFFFFFF;
  const seed2 = ((i * 1013904223 + 1664525) >>> 0) / 0xFFFFFFFF;
  return {
    x: (i % 10) * 11 + 5,
    y: Math.floor(i / 10) * 20 + 5,
    size: seed1 > 0.8 ? 2 : 1.5,
    opacity: 0.15 + seed2 * 0.25,
  };
});

export default function HeroParallax({ children }: HeroParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Disable on touch / reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (prefersReduced || isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      // Normalize to -1 → 1
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      };
    };

    const animate = () => {
      // Lerp for smooth follow
      currentRef.current.x += (mouseRef.current.x - currentRef.current.x) * 0.06;
      currentRef.current.y += (mouseRef.current.y - currentRef.current.y) * 0.06;

      const { x, y } = currentRef.current;

      // Particles layer — slowest, deepest
      if (particlesRef.current) {
        particlesRef.current.style.transform = `translate(${x * -12}px, ${y * -8}px)`;
      }

      // Orbs layer — medium
      if (orbsRef.current) {
        orbsRef.current.style.transform = `translate(${x * -22}px, ${y * -16}px)`;
      }

      // Card layer — subtle tilt
      if (cardRef.current) {
        const tiltX = y * -4;
        const tiltY = x * 4;
        cardRef.current.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate(${x * -6}px, ${y * -4}px)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    const el = containerRef.current;
    el?.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      el?.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Particle grid layer */}
      <div
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        aria-hidden="true"
        style={{ transition: "none" }}
      >
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-sky-400"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              boxShadow: p.size > 1.8 ? `0 0 4px 1px rgba(56,189,248,0.4)` : "none",
            }}
          />
        ))}
        {/* Subtle grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#38bdf8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Glowing orbs layer */}
      <div
        ref={orbsRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
        aria-hidden="true"
        style={{ transition: "none" }}
      >
        {ORBS.map((orb, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
              opacity: orb.opacity,
              background: `radial-gradient(circle, #38bdf8 0%, #0ea5e9 40%, transparent 70%)`,
              transform: "translate(-50%, -50%)",
              filter: "blur(40px)",
            }}
          />
        ))}
      </div>

      {/* Foreground card layer — tilt */}
      <div
        ref={cardRef}
        className="relative z-10 w-full will-change-transform"
        style={{ transition: "none", transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </div>
  );
}
