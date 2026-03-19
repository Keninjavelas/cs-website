"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export type FlipEffect = "confetti" | "lightning" | "stars" | "matrix" | "coins" | "paint";

interface FlipCardProps {
  image: string;
  name: string;
  role: string;
  description: string;
  imagePosition?: string;
  linkedin?: string;
export function FlipCard({
  image, name, role, description,
  imagePosition = "center", linkedin, effect,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const toggleFlip = () => {
    setFlipped((prev) => {
      if (!prev) setTimeout(fireEffect, 320);
      return !prev;
    });
  };
  const hasLinkedIn = linkedin && linkedin !== "#";
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => () => { cancelAnimationFrame(rafRef.current); }, []);

  function fireEffect() {
    const canvas = canvasRef.current;
    <button
      ref={cardRef}
      type="button"
      onClick={toggleFlip}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card block w-full text-left"
      aria-pressed={flipped}
      aria-label={`Flip card for ${name}`}
      style={{
        transform: !flipped ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : undefined,
        transition: flipped ? "transform 0.6s cubic-bezier(.4,.2,.2,1)" : "transform 0.15s ease-out",
      }}
    >   w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2, drot: (Math.random() - 0.5) * 0.2,
        color: `hsl(${Math.random() * 360},90%,60%)`,
      }));
      const draw = () => {
        ctx.clearRect(0, 0, W, H); let alive = false;
        pieces.forEach((p) => {
          p.x += p.vx; p.y += p.vy; p.rot += p.drot;
          if (p.y < H + 20) alive = true;
          ctx.save(); ctx.translate(p.x + p.w / 2, p.y + p.h / 2); ctx.rotate(p.rot);
          ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        });
        if (alive) rafRef.current = requestAnimationFrame(draw);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
    if (effect === "lightning") {
      let frame = 0;
      const bolt = () => {
        const pts = [{ x: W / 2 + (Math.random() - 0.5) * 60, y: 0 }]; let y = 0;
        while (y < H) { y += 18 + Math.random() * 22; pts.push({ x: pts[pts.length - 1].x + (Math.random() - 0.5) * 60, y }); }
        return pts;
        <div className="card-face card-back">
          <canvas ref={canvasRef} className="effect-canvas" aria-hidden="true" />
          <div className="description">{description}</div>
        </div>aw = () => {
        ctx.clearRect(0, 0, W, H);
        if (frame % 4 === 0) bolts[frame % 2] = bolt();
        bolts.forEach((pts) => {
          ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
          pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
          ctx.strokeStyle = `rgba(180,220,255,${0.6 + Math.random() * 0.4})`; ctx.lineWidth = 1.5 + Math.random();
          ctx.shadowColor = "#7dd3fc"; ctx.shadowBlur = 12; ctx.stroke();
        });
        frame++; if (frame < 60) rafRef.current = requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
    if (effect === "stars") {
      const stars = Array.from({ length: 60 }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 2.5,
        alpha: Math.random(), da: 0.02 + Math.random() * 0.04,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      }));
      let frame = 0;
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        stars.forEach((s) => {
          s.alpha += s.da; if (s.alpha > 1 || s.alpha < 0) s.da *= -1;
          s.x += s.vx; s.y += s.vy;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,220,255,${Math.abs(s.alpha)})`; ctx.fill();
        });
        frame++; if (frame < 120) rafRef.current = requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
    if (effect === "matrix") {
      const cols = Math.floor(W / 14);
      const drops = Array.from({ length: cols }, () => Math.random() * -H);
      const chars = "01アイウエオカキクケコ"; let frame = 0;
      const draw = () => {
        .card-back {
          transform: rotateY(180deg);
        }

        .effect-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          border-radius: 16px;
        }

        .avatar {] += 14; if (drops[i] > H && Math.random() > 0.97) drops[i] = 0;
        });
        frame++; if (frame < 90) rafRef.current = requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
    if (effect === "coins") {
      const coins = Array.from({ length: 30 }, () => ({
        x: Math.random() * W, y: -20 - Math.random() * 80,
        vy: 2 + Math.random() * 3, r: 8 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
      }));
      let frame = 0;
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        coins.forEach((c) => {
          c.y += c.vy; c.phase += 0.12;
          ctx.save(); ctx.translate(c.x, c.y); ctx.scale(Math.cos(c.phase), 1);
          const g = ctx.createRadialGradient(0, -c.r * 0.3, 1, 0, 0, c.r);
          g.addColorStop(0, "#ffe066"); g.addColorStop(0.6, "#f59e0b"); g.addColorStop(1, "#92400e");
          ctx.beginPath(); ctx.arc(0, 0, c.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.restore();
        });
        frame++; if (frame < 90) rafRef.current = requestAnimationFrame(draw); else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
    if (effect === "paint") {
      const splats = Array.from({ length: 12 }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: 0, maxR: 20 + Math.random() * 40,
        color: `hsla(${Math.random() * 360},85%,60%,0.7)`, dr: 1.5 + Math.random() * 2,
      }));
      let frame = 0;
      const draw = () => {
        splats.forEach((s) => {
          if (s.r < s.maxR) { s.r += s.dr; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fillStyle = s.color; ctx.fill(); }
        });
        frame++; if (frame < 80) rafRef.current = requestAnimationFrame(draw);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
  }
  image, name, role, description,
  imagePosition = "center", linkedin, effect,
}: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
        .description {
          width: 100%;
          height: 100%;
          overflow-y: auto;
          text-align: center;
          color: rgba(255,255,255,0.9);
          line-height: 1.7;
          padding-right: 4px;
          position: relative;
          z-index: 2;
        }s.width = canvas.offsetWidth || 320;
    canvas.height = canvas.offsetHeight || 400;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const W = canvas.width, H = canvas.height;

    if (effect === "confetti") {
      const pieces = Array.from({ length: 80 }, () => ({
        x: Math.random() * W, y: -20 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 3,
        w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2, drot: (Math.random() - 0.5) * 0.2,
        color: `hsl(${Math.random() * 360},90%,60%)`,
      }));
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        let alive = false;
        pieces.forEach((p) => {
          p.x += p.vx; p.y += p.vy; p.rot += p.drot;
          if (p.y < H + 20) alive = true;
          ctx.save();
          ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });
        if (alive) rafRef.current = requestAnimationFrame(draw);
      };
      rafRef.current = requestAnimationFrame(draw);
    }

    if (effect === "lightning") {
      let frame = 0;
      const bolt = () => {
        const pts = [{ x: W / 2 + (Math.random() - 0.5) * 60, y: 0 }];
        let y = 0;
        while (y < H) { y += 18 + Math.random() * 22; pts.push({ x: pts[pts.length - 1].x + (Math.random() - 0.5) * 60, y }); }
        return pts;
      };
      const bolts = [bolt(), bolt()];
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        if (frame % 4 === 0) bolts[frame % 2] = bolt();
        bolts.forEach((pts) => {
          ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
          pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
          ctx.strokeStyle = `rgba(180,220,255,${0.6 + Math.random() * 0.4})`;
          ctx.lineWidth = 1.5 + Math.random();
          ctx.shadowColor = "#7dd3fc"; ctx.shadowBlur = 12;
          ctx.stroke();
        });
        frame++;
        if (frame < 60) rafRef.current = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }

    if (effect === "stars") {
      const stars = Array.from({ length: 60 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: 0.5 + Math.random() * 2.5,
        alpha: Math.random(), da: 0.02 + Math.random() * 0.04,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      }));
      let frame = 0;
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        stars.forEach((s) => {
          s.alpha += s.da; if (s.alpha > 1 || s.alpha < 0) s.da *= -1;
          s.x += s.vx; s.y += s.vy;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,220,255,${Math.abs(s.alpha)})`; ctx.fill();
        });
        frame++;
        if (frame < 120) rafRef.current = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }

    if (effect === "matrix") {
      const cols = Math.floor(W / 14);
      const drops = Array.from({ length: cols }, () => Math.random() * -H);
      const chars = "01アイウエオカキクケコ";
      let frame = 0;
      const draw = () => {
        ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(0, 0, W, H);
        ctx.font = "12px monospace";
        drops.forEach((y, i) => {
          const ch = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillStyle = `rgba(0,255,100,${0.5 + Math.random() * 0.5})`;
          ctx.fillText(ch, i * 14, y);
          drops[i] += 14;
          if (drops[i] > H && Math.random() > 0.97) drops[i] = 0;
        });
        frame++;
        if (frame < 90) rafRef.current = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }

    if (effect === "coins") {
      const coins = Array.from({ length: 30 }, () => ({
        x: Math.random() * W, y: -20 - Math.random() * 80,
        vy: 2 + Math.random() * 3, r: 8 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
      }));
      let frame = 0;
      const draw = () => {
        ctx.clearRect(0, 0, W, H);
        coins.forEach((c) => {
          c.y += c.vy; c.phase += 0.12;
          ctx.save(); ctx.translate(c.x, c.y); ctx.scale(Math.cos(c.phase), 1);
          const g = ctx.createRadialGradient(0, -c.r * 0.3, 1, 0, 0, c.r);
          g.addColorStop(0, "#ffe066"); g.addColorStop(0.6, "#f59e0b"); g.addColorStop(1, "#92400e");
          ctx.beginPath(); ctx.arc(0, 0, c.r, 0, Math.PI * 2);
          ctx.fillStyle = g; ctx.fill(); ctx.restore();
        });
        frame++;
        if (frame < 90) rafRef.current = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, W, H);
      };
      rafRef.current = requestAnimationFrame(draw);
    }

    if (effect === "paint") {
      const splats = Array.from({ length: 12 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: 0, maxR: 20 + Math.random() * 40,
        color: `hsla(${Math.random() * 360},85%,60%,0.7)`,
        dr: 1.5 + Math.random() * 2,
      }));
      let frame = 0;
      const draw = () => {
        splats.forEach((s) => {
          if (s.r < s.maxR) {
            s.r += s.dr;
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = s.color; ctx.fill();
          }
        });
        frame++;
        if (frame < 80) rafRef.current = requestAnimationFrame(draw);
      };
      rafRef.current = requestAnimationFrame(draw);
    }
  }

  const toggleFlip = () => {
    setFlipped((prev) => {
      if (!prev) setTimeout(fireEffect, 320); // wait for flip animation to complete
      return !prev;
    });
  };

  const hasLinkedIn = linkedin && linkedin !== "#";

  return (
    <button
      type="button"
      onClick={toggleFlip}
      onMouseMove={(e) => {
        if (flipped) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((e.clientY - rect.top) / rect.height - 0.5) * -16,
          y: ((e.clientX - rect.left) / rect.width - 0.5) * 16,
        });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="card block w-full text-left"
      aria-pressed={flipped}
      aria-label={`Flip card for ${name}`}
      style={{
        transform: !flipped
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : undefined,
        transition: flipped
          ? "transform 0.6s cubic-bezier(.4,.2,.2,1)"
          : "transform 0.15s ease-out",
      }}
    >
      <div className={`card-inner ${flipped ? "is-flipped" : ""}`}>
        {/* FRONT */}
        <div className="card-face card-front">
          <div className="avatar">
            <Image src={image} alt={name} fill sizes="160px"
              className="object-cover" style={{ objectPosition: imagePosition }} />
          </div>
          <h3 className="name">{name}</h3>
          <p className="role">{role}</p>
          {hasLinkedIn && (
            <a href={linkedin} target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()} className="linkedin-button">
              View LinkedIn
            </a>
          )}
          <p className="hint">Click to flip</p>
        </div>

        {/* BACK */}
        <div className="card-face card-back">
          <canvas ref={canvasRef} className="effect-canvas" aria-hidden="true" />
          <div className="description">{description}</div>
        </div>
      </div>

      <style jsx>{`
        .card { perspective: 1200px; height: 400px; }
        .card-inner {
          position: relative; width: 100%; height: 100%;
          transition: transform 0.6s cubic-bezier(.4,.2,.2,1);
          transform-style: preserve-3d;
        }
        .card-inner.is-flipped { transform: rotateY(180deg); }
        .card-face {
          position: absolute; width: 100%; height: 100%;
          backface-visibility: hidden; -webkit-backface-visibility: hidden;
          border-radius: 16px; background: #0f172a;
          border: 1px solid rgba(255,255,255,0.1); padding: 24px;
          display: flex; flex-direction: column;
          justify-content: center; align-items: center; overflow: hidden;
        }
        .card-back { transform: rotateY(180deg); }
        .effect-canvas {
          position: absolute; inset: 0; width: 100%; height: 100%;
          pointer-events: none; z-index: 1; border-radius: 16px;
        }
        .avatar {
          width: 160px; height: 160px; border-radius: 9999px;
          overflow: hidden; position: relative;
          border: 4px solid rgba(255,255,255,0.2);
          margin-bottom: 20px; flex-shrink: 0;
        }
        .name { font-size: 1.25rem; font-weight: 700; line-height: 1.3; text-align: center; }
        .role { margin-top: 4px; color: rgba(255,255,255,0.75); text-align: center; }
        .linkedin-button {
          display: inline-block; margin-top: 12px; padding: 8px 16px;
          background-color: #2563eb; color: white; font-size: 0.875rem;
          font-weight: 500; border-radius: 9999px;
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.2s ease; text-decoration: none;
          z-index: 10; position: relative;
        }
        .linkedin-button:hover {
          background-color: #1d4ed8; transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37,99,235,0.4);
        }
        .hint { margin-top: 14px; font-size: 0.75rem; color: rgba(255,255,255,0.6); text-align: center; }
        .description {
          position: relative; z-index: 2; width: 100%; height: 100%;
          overflow-y: auto; text-align: center; color: rgba(255,255,255,0.9);
          line-height: 1.7; padding-right: 4px;
        }
      `}</style>
    </button>
  );
}
