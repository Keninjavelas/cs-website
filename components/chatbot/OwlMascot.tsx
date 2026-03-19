"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import ChatWindow from "./ChatWindow";

const IDLE_TIMEOUT = 10000;
const BUBBLE_DURATION = 5000;
const SNAP_MARGIN = 24;
const STORAGE_KEY = "styza-pos";

const SPEECH_MESSAGES = [
  "Need help?",
  "Ask me about events!",
  "Want to join IEEE?",
  "I can help you navigate!",
];

interface Pos { x: number; y: number }

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

function getDefaultPos(): Pos {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  return {
    x: window.innerWidth - 96 - SNAP_MARGIN,
    y: window.innerHeight - 96 - SNAP_MARGIN,
  };
}

function loadPos(): Pos | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Pos;
    if (p.x < 0 || p.y < 0 || p.x > window.innerWidth - 40 || p.y > window.innerHeight - 40) return null;
    return p;
  } catch { return null; }
}

export default function OwlMascot() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleMsg, setBubbleMsg] = useState(SPEECH_MESSAGES[0]);
  const [wiggle, setWiggle] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pos, setPos] = useState<Pos>({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  const chatWindowRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const bubbleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const wiggleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Drag state lives entirely in a ref — no setState during drag
  const dragRef = useRef({
    active: false,
    didDrag: false,       // true if pointer moved > threshold
    startX: 0, startY: 0,
    originX: 0, originY: 0,
  });

  useEffect(() => {
    setMounted(true);
    setPos(loadPos() ?? getDefaultPos());
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(pos)); } catch { /* noop */ }
  }, [pos, mounted]);

  useEffect(() => {
    const onResize = () => {
      setPos((p) => ({
        x: clamp(p.x, SNAP_MARGIN, window.innerWidth - 96 - SNAP_MARGIN),
        y: clamp(p.y, SNAP_MARGIN, window.innerHeight - 96 - SNAP_MARGIN),
      }));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── DRAG — all on the button so pointer capture works cleanly ──
  const onPointerDown = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    // Only primary button / touch
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      didDrag: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
  }, [pos]);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) < 6) return;
    dragRef.current.didDrag = true;
    setIsDragging(true);
    setPos({
      x: clamp(dragRef.current.originX + dx, SNAP_MARGIN, window.innerWidth - 96 - SNAP_MARGIN),
      y: clamp(dragRef.current.originY + dy, SNAP_MARGIN, window.innerHeight - 96 - SNAP_MARGIN),
    });
  }, []);

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false;
    setIsDragging(false);
    // didDrag stays set — onClick fires next and reads it
  }, []);

  const handleOwlClick = useCallback(() => {
    // If we dragged, swallow the click
    if (dragRef.current.didDrag) {
      dragRef.current.didDrag = false;
      return;
    }
    setIsChatOpen((prev) => !prev);
    setShowBubble(false);
  }, []);

  // ── IDLE BUBBLE ──
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (isChatOpen) return;
    idleTimerRef.current = setTimeout(() => {
      const msg = SPEECH_MESSAGES[Math.floor(Math.random() * SPEECH_MESSAGES.length)];
      setBubbleMsg(msg);
      setShowBubble(true);
      bubbleTimerRef.current = setTimeout(() => setShowBubble(false), BUBBLE_DURATION);
    }, IDLE_TIMEOUT);
  }, [isChatOpen]);

  useEffect(() => {
    resetIdleTimer();
    const events = ["mousemove", "click", "keydown", "scroll", "touchstart"];
    const handler = () => { setShowBubble(false); resetIdleTimer(); };
    events.forEach((ev) => window.addEventListener(ev, handler, { passive: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handler));
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, [resetIdleTimer]);

  // ── WING WIGGLE ──
  useEffect(() => {
    const schedule = () => {
      wiggleTimerRef.current = setTimeout(() => {
        setWiggle(true);
        setTimeout(() => setWiggle(false), 500);
        schedule();
      }, 12000 + Math.random() * 3000);
    };
    schedule();
    return () => { if (wiggleTimerRef.current) clearTimeout(wiggleTimerRef.current); };
  }, []);

  // ── OUTSIDE CLICK ──
  useEffect(() => {
    if (!isChatOpen) return;
    const timer = setTimeout(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          chatWindowRef.current &&
          !chatWindowRef.current.contains(event.target as Node) &&
          btnRef.current &&
          !btnRef.current.contains(event.target as Node)
        ) {
          setIsChatOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, 100);
    return () => clearTimeout(timer);
  }, [isChatOpen]);

  const chatY = pos.y - 520;

  if (!mounted) return null;

  return (
    <>
      {/* Chat Window */}
      <div
        ref={chatWindowRef}
        className={[
          "fixed w-[320px] sm:w-[380px] z-[9999]",
          "transition-all duration-300 ease-out",
          isChatOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none",
        ].join(" ")}
        style={{
          left: clamp(pos.x - 300, 8, window.innerWidth - 388),
          top: Math.max(8, chatY),
        }}
      >
        <ChatWindow onClose={() => setIsChatOpen(false)} onThinkingChange={setIsThinking} />
      </div>

      {/* Owl — the button IS the drag handle */}
      <div
        className="fixed z-[10000] select-none"
        style={{ left: pos.x, top: pos.y }}
      >
        {/* Speech Bubble */}
        {showBubble && !isChatOpen && (
          <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 whitespace-nowrap animate-owl-bubble pointer-events-none">
            <div className="relative bg-[#0B1120] text-sky-100 text-xs font-medium px-3 py-1.5 rounded-full shadow-lg border border-sky-500/30">
              {bubbleMsg}
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0B1120] border-r border-b border-sky-500/30 rotate-45" />
            </div>
          </div>
        )}

        <button
          ref={btnRef}
          onClick={handleOwlClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          className="group relative focus:outline-none"
          aria-label={isChatOpen ? "Close chat assistant" : "Open chat assistant"}
          style={{
            cursor: isDragging ? "grabbing" : "grab",
            transition: isDragging ? "none" : "filter 0.3s",
            filter: isDragging ? "drop-shadow(0 8px 24px rgba(56,189,248,0.5))" : undefined,
            touchAction: "none",
          }}
        >
          <div
            className={[
              "relative w-20 h-20 sm:w-24 sm:h-24",
              "transition-transform duration-300 ease-out",
              !isDragging ? "group-hover:scale-110" : "",
              "animate-owl-float",
              wiggle ? "animate-owl-wiggle" : "",
              isThinking ? "styza-thinking" : "",
            ].filter(Boolean).join(" ")}
            aria-busy={isThinking}
          >
            {/* Glowing backdrop */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0.06) 60%, transparent 80%)",
                boxShadow: "0 0 18px 6px rgba(56,189,248,0.18)",
                borderRadius: "9999px",
              }}
            />
            {isThinking && (
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-sky-400/25 blur-xl scale-125" />
            )}
            <Image
              src="/assets/robot-owl.svg"
              alt="Styza, IEEE Assistant Owl"
              fill
              sizes="(max-width: 640px) 80px, 96px"
              className="object-contain drop-shadow-lg"
              priority
              draggable={false}
            />
          </div>

          {/* Online dot */}
          <span className={[
            "absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#0B1120]",
            isChatOpen ? "bg-green-500" : "bg-sky-500 animate-pulse",
          ].join(" ")} />
        </button>
      </div>
    </>
  );
}
