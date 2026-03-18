"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ChatWindow from "./ChatWindow";

const IDLE_TIMEOUT = 10000;
const BUBBLE_DURATION = 5000;

const SPEECH_MESSAGES = [
  "Need help?",
  "Ask me about events!",
  "Want to join IEEE?",
  "I can help you navigate!",
];

export default function OwlMascot() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleMsg, setBubbleMsg] = useState(SPEECH_MESSAGES[0]);
  const [wiggle, setWiggle] = useState(false);
  const chatWindowRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const bubbleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const wiggleTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Idle speech bubble
  const resetIdleTimer = () => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (isChatOpen) return;
    idleTimerRef.current = setTimeout(() => {
      const msg = SPEECH_MESSAGES[Math.floor(Math.random() * SPEECH_MESSAGES.length)];
      setBubbleMsg(msg);
      setShowBubble(true);
      bubbleTimerRef.current = setTimeout(() => setShowBubble(false), BUBBLE_DURATION);
    }, IDLE_TIMEOUT);
  };

  useEffect(() => {
    resetIdleTimer();
    const events = ["mousemove", "click", "keydown", "scroll", "touchstart"];
    const handler = () => {
      setShowBubble(false);
      resetIdleTimer();
    };
    events.forEach((e) => window.addEventListener(e, handler, { passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, handler));
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, [isChatOpen]);

  // Wing wiggle every ~12s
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

  // Close chat on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatWindowRef.current && !chatWindowRef.current.contains(event.target as Node)) {
        setIsChatOpen(false);
      }
    };
    if (isChatOpen) document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isChatOpen]);

  const handleOwlClick = () => {
    setIsChatOpen((prev) => !prev);
    setShowBubble(false);
  };

  return (
    <>
      {/* Chat Window */}
      <div
        ref={chatWindowRef}
        className={[
          "fixed bottom-28 right-6 sm:right-10 w-[320px] sm:w-[380px] z-[9999]",
          "transition-all duration-300 ease-out transform",
          isChatOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none",
        ].join(" ")}
      >
        <ChatWindow onClose={() => setIsChatOpen(false)} onThinkingChange={setIsThinking} />
      </div>

      {/* Owl Mascot */}
      <div className="fixed bottom-6 right-6 sm:right-10 z-[10000]">
        {/* Speech Bubble */}
        {showBubble && !isChatOpen && (
          <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 whitespace-nowrap animate-owl-bubble">
            <div className="relative bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-lg border border-gray-200">
              {bubbleMsg}
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-gray-200 rotate-45" />
            </div>
          </div>
        )}

        <button
          onClick={handleOwlClick}
          className="owl-mascot-trigger group relative focus:outline-none"
          aria-label={isChatOpen ? "Close chat assistant" : "Open chat assistant"}
        >
          <div
            className={[
              "relative w-16 h-16 sm:w-20 sm:h-20",
              "transition-transform duration-300 ease-out group-hover:scale-110",
              "animate-owl-float",
              wiggle ? "animate-owl-wiggle" : "",
              isThinking ? "styza-thinking" : "",
            ].filter(Boolean).join(" ")}
            aria-busy={isThinking}
          >
            {isThinking && (
              <span aria-hidden="true" className="absolute inset-0 rounded-full bg-sky-400/25 blur-xl scale-125" />
            )}
            <Image
              src="/assets/robot-owl.svg"
              alt="Styza, IEEE Assistant Owl"
              fill
              sizes="80px"
              className="object-contain drop-shadow-lg"
              priority
            />
          </div>

          {/* Online dot */}
          {isChatOpen && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0B1120]" />
          )}
        </button>
      </div>
    </>
  );
}
