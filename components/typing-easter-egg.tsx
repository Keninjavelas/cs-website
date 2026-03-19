"use client";

import { useEffect, useState } from "react";

const TRIGGER = "ieee";
const MESSAGES = [
  "🦉 You found me! IEEE stands for Innovation, Excellence, Engineering & Enthusiasm here!",
  "🦉 Did you know? IEEE has 400,000+ members worldwide. You could be one of them!",
  "🦉 Psst — join our WhatsApp community to stay in the loop!",
];

export default function TypingEasterEgg() {
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  const bufferRef = { current: "" };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input/textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      bufferRef.current = (bufferRef.current + e.key.toLowerCase()).slice(-TRIGGER.length);
      if (bufferRef.current === TRIGGER) {
        bufferRef.current = "";
        setMsg(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
        setShow(true);
        setTimeout(() => setShow(false), 5000);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!show) return null;

  return (
    <div
      className="fixed bottom-32 left-1/2 -translate-x-1/2 z-[99997] animate-owl-bubble"
      role="status"
      aria-live="polite"
    >
      <div className="bg-[#0B1120] border border-sky-500/40 text-sky-100 text-sm font-medium px-5 py-3 rounded-2xl shadow-2xl shadow-sky-500/20 max-w-xs text-center">
        {msg}
      </div>
    </div>
  );
}
