"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Megaphone } from "lucide-react";

interface TickerItem {
  id: string;
  title: string;
  slug: string;
}

interface AnnouncementTickerProps {
  items: TickerItem[];
}

export default function AnnouncementTicker({ items }: AnnouncementTickerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = sessionStorage.getItem("ticker-dismissed");
    if (saved === "true") setDismissed(true);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("ticker-dismissed", "true");
  };

  if (!mounted || dismissed || items.length === 0) return null;

  // Duplicate items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="w-full bg-[#0a1628] border-b border-sky-500/20 text-sm overflow-hidden relative z-40">
      <div className="flex items-center">
        {/* Label */}
        <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 bg-sky-600/20 border-r border-sky-500/20 text-sky-400 font-semibold text-xs uppercase tracking-wider">
          <Megaphone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Updates</span>
        </div>

        {/* Scrolling track */}
        <div className="flex-1 overflow-hidden">
          <div className="ticker-track flex gap-12 whitespace-nowrap py-2 px-4">
            {doubled.map((item, i) => (
              <Link
                key={`${item.id}-${i}`}
                href={`/announcements/${item.slug}`}
                className="text-gray-300 hover:text-sky-400 transition-colors flex-shrink-0"
              >
                <span className="text-sky-500 mr-2">→</span>
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Dismiss */}
        <button
          onClick={dismiss}
          className="flex-shrink-0 p-2 text-gray-500 hover:text-white transition-colors"
          aria-label="Dismiss ticker"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
