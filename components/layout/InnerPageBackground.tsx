"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "about"
  | "team"
  | "events"
  | "achievements"
  | "membership"
  | "contact";

const variantClasses: Record<
  Variant,
  {
    surface: string;
    motif: string;
    primary: string;
    secondary: string;
    texture: string;
    accent: string;
    motion: string;
  }
> = {
  about: {
    surface: "inner-page-surface-about",
    motif: "inner-page-motif-about",
    primary: "inner-page-glow-teal",
    secondary: "inner-page-glow-blueprint",
    texture: "inner-page-grid-blueprint",
    accent: "inner-page-accent-about",
    motion: "inner-page-motion-about",
  },
  team: {
    surface: "inner-page-surface-team",
    motif: "inner-page-motif-team",
    primary: "inner-page-glow-cyan",
    secondary: "inner-page-glow-spotlight",
    texture: "inner-page-grid-cyan",
    accent: "inner-page-accent-team",
    motion: "inner-page-motion-team",
  },
  events: {
    surface: "inner-page-surface-events",
    motif: "inner-page-motif-events",
    primary: "inner-page-glow-electric",
    secondary: "inner-page-glow-motion",
    texture: "inner-page-grid-motion",
    accent: "inner-page-accent-events",
    motion: "inner-page-motion-events",
  },
  achievements: {
    surface: "inner-page-surface-achievements",
    motif: "inner-page-motif-achievements",
    primary: "inner-page-glow-gold",
    secondary: "inner-page-glow-prestige",
    texture: "inner-page-grid-prestige",
    accent: "inner-page-accent-achievements",
    motion: "inner-page-motion-achievements",
  },
  membership: {
    surface: "inner-page-surface-membership",
    motif: "inner-page-motif-membership",
    primary: "inner-page-glow-green",
    secondary: "inner-page-glow-pathway",
    texture: "inner-page-grid-pathway",
    accent: "inner-page-accent-membership",
    motion: "inner-page-motion-membership",
  },
  contact: {
    surface: "inner-page-surface-contact",
    motif: "inner-page-motif-contact",
    primary: "inner-page-glow-map",
    secondary: "inner-page-glow-contact",
    texture: "inner-page-grid-map",
    accent: "inner-page-accent-contact",
    motion: "inner-page-motion-contact",
  },
};

interface InnerPageBackgroundProps {
  variant: Variant;
}

export function InnerPageBackground({ variant }: InnerPageBackgroundProps) {
  const classes = variantClasses[variant];
  const interactiveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = interactiveRef.current;
    if (!root) return;

    const setOffsets = (
      xRatio: number,
      yRatio: number,
      cursorX = window.innerWidth / 2,
      cursorY = window.innerHeight / 2
    ) => {
      root.style.setProperty("--inner-offset-x", `${xRatio * 44}px`);
      root.style.setProperty("--inner-offset-y", `${yRatio * 36}px`);
      root.style.setProperty("--inner-offset-soft-x", `${xRatio * 22}px`);
      root.style.setProperty("--inner-offset-soft-y", `${yRatio * 18}px`);
      root.style.setProperty("--inner-offset-strong-x", `${xRatio * 62}px`);
      root.style.setProperty("--inner-offset-strong-y", `${yRatio * 54}px`);
      root.style.setProperty("--inner-tilt-x", `${yRatio * -5}deg`);
      root.style.setProperty("--inner-tilt-y", `${xRatio * 6}deg`);
      root.style.setProperty("--inner-cursor-x", `${cursorX}px`);
      root.style.setProperty("--inner-cursor-y", `${cursorY}px`);
    };

    const handleMove = (event: MouseEvent) => {
      const xRatio = event.clientX / window.innerWidth - 0.5;
      const yRatio = event.clientY / window.innerHeight - 0.5;
      setOffsets(xRatio, yRatio, event.clientX, event.clientY);
    };

    const handleLeave = () => {
      setOffsets(0, 0);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseout", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseout", handleLeave);
    };
  }, []);

  return (
    <div ref={interactiveRef} className="inner-page-interactive" aria-hidden="true">
      <div className={cn("inner-page-surface", classes.surface)} aria-hidden="true" />
      <div className="inner-page-cursor-hotspot" aria-hidden="true" />
      <div className="inner-page-motif-shell" aria-hidden="true">
        <div className={cn("inner-page-motif-overlay", classes.motif)} aria-hidden="true" />
      </div>
      <div className={cn("inner-page-accent-overlay", classes.accent)} aria-hidden="true" />
      <div className="inner-page-glow-shell inner-page-glow-shell-primary" aria-hidden="true">
        <div className={cn("inner-page-glow inner-page-glow-primary", classes.primary)} aria-hidden="true" />
      </div>
      <div className="inner-page-glow-shell inner-page-glow-shell-secondary" aria-hidden="true">
        <div className={cn("inner-page-glow inner-page-glow-secondary", classes.secondary)} aria-hidden="true" />
      </div>
      <div className={cn("inner-page-grid-overlay", classes.texture)} aria-hidden="true" />
      <div className="inner-page-motion-shell" aria-hidden="true">
        <div className={cn("inner-page-motion-overlay", classes.motion)} aria-hidden="true" />
      </div>
    </div>
  );
}
