"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  label: string;
  items: FAQItem[];
}

const FAQ_DATA: FAQCategory[] = [
  {
    label: "General",
    items: [
      {
        q: "What is IEEE Computer Society?",
        a: "IEEE Computer Society is the world's premier organization for computing professionals. It brings together technologists, researchers, educators, and students globally to advance the theory, practice, and application of computing.",
      },
      {
        q: "What is a Student Chapter?",
        a: "A Student Chapter is a locally organized group affiliated with IEEE CS at a college or university. Our chapter at HKBK College of Engineering is officially recognized and operates under IEEE governance.",
      },
      {
        q: "When was this chapter established?",
        a: "The IEEE Computer Society Student Chapter at HKBK College of Engineering was officially established in 2026, making it one of the newest and most energetic chapters in the region.",
      },
      {
        q: "Who can attend chapter events?",
        a: "Most of our events are open to all students at HKBK College. Some specialized workshops or competitions may be limited to IEEE CS members. Check individual event pages for details.",
      },
    ],
  },
  {
    label: "Membership",
    items: [
      {
        q: "How do I join IEEE CS?",
        a: "You can join by visiting our Membership page and filling out the registration form. Membership gives you access to exclusive workshops, networking events, and IEEE's global resources.",
      },
      {
        q: "Is there a membership fee?",
        a: "Student membership fees are kept minimal to ensure accessibility. Visit the Membership page for current fee details and what's included in your membership package.",
      },
      {
        q: "What are the benefits of joining?",
        a: "Members get access to IEEE digital library resources, priority registration for events, networking with professionals, certificates of participation, and the chance to take on leadership roles within the chapter.",
      },
      {
        q: "Can I join if I'm not a CS student?",
        a: "Absolutely. IEEE CS welcomes students from all engineering and technology disciplines — ECE, IT, AI/ML, and more. If you're passionate about computing, you belong here.",
      },
    ],
  },
  {
    label: "Events",
    items: [
      {
        q: "What kind of events does the chapter organize?",
        a: "We organize technical workshops, hackathons, guest lectures from industry experts, coding competitions, project showcases, and networking sessions throughout the academic year.",
      },
      {
        q: "How do I register for an event?",
        a: "Visit the Events page, find the event you're interested in, and click Register. You'll receive a confirmation email with all the details.",
      },
      {
        q: "Are events free for members?",
        a: "Most events are free or heavily discounted for IEEE CS members. Non-members may attend select events at a nominal fee. Membership is always the best value.",
      },
      {
        q: "Can I suggest an event topic?",
        a: "Yes! We love member-driven ideas. Reach out via the Contact page or speak to any executive committee member. Your suggestions directly shape our event calendar.",
      },
    ],
  },
  {
    label: "Leadership",
    items: [
      {
        q: "How is the chapter structured?",
        a: "The chapter is led by an Executive Committee comprising a Chairperson, Vice Chair, Secretary, Treasurer, Web Master, and Design Head — all elected student members. Faculty Advisors provide guidance and oversight.",
      },
      {
        q: "Can I become a chapter officer?",
        a: "Yes. Officer elections are held annually. Any active IEEE CS member in good standing is eligible to run for an executive position. It's a great way to develop leadership skills.",
      },
      {
        q: "Who are the faculty advisors?",
        a: "Our faculty advisors are experienced professors from HKBK College who guide the chapter's strategic direction and ensure alignment with IEEE standards. Visit the Team page to meet them.",
      },
    ],
  },
];

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className={[
        "faq-item rounded-xl border transition-all duration-300 overflow-hidden",
        isOpen
          ? "border-primary/40 bg-primary/5"
          : "border-white/8 bg-white/[0.03] hover:border-white/15",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className={`font-medium text-sm sm:text-base leading-snug transition-colors ${isOpen ? "text-white" : "text-white/80"}`}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${isOpen ? "bg-primary/20 text-primary" : "bg-white/5 text-white/40"}`}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // Measure active tab for sliding indicator
  useEffect(() => {
    const container = tabsRef.current;
    if (!container) return;
    const btn = container.querySelectorAll<HTMLButtonElement>("[data-tab]")[activeCategory];
    if (!btn) return;
    setIndicatorStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [activeCategory]);

  const handleCategoryChange = (i: number) => {
    setActiveCategory(i);
    setOpenIndex(0);
  };

  const items = FAQ_DATA[activeCategory].items;

  return (
    <section className="space-y-8">
      {/* Category tab bar */}
      <div className="relative" ref={tabsRef}>
        {/* Track */}
        <div className="flex gap-1 bg-white/[0.04] border border-white/8 rounded-2xl p-1.5 overflow-x-auto scrollbar-none">
          {/* Sliding indicator */}
          <motion.div
            className="absolute top-1.5 bottom-1.5 rounded-xl bg-gradient-to-r from-primary/30 to-blue-500/20 border border-primary/30 pointer-events-none"
            animate={{ left: indicatorStyle.left + 6, width: indicatorStyle.width - 12 }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            style={{ left: indicatorStyle.left + 6, width: indicatorStyle.width - 12 }}
          />

          {FAQ_DATA.map((cat, i) => (
            <button
              key={cat.label}
              data-tab
              type="button"
              onClick={() => handleCategoryChange(i)}
              className={[
                "relative z-10 flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200",
                activeCategory === i ? "text-white" : "text-white/50 hover:text-white/80",
              ].join(" ")}
            >
              {cat.label}
              {activeCategory === i && (
                <motion.span
                  layoutId="tab-dot"
                  className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-primary"
                />
              )}
            </button>
          ))}
        </div>

        {/* Glow under active tab */}
        <motion.div
          className="absolute -bottom-2 h-4 rounded-full blur-md bg-primary/20 pointer-events-none"
          animate={{ left: indicatorStyle.left + 6, width: indicatorStyle.width - 12 }}
          transition={{ type: "spring", stiffness: 400, damping: 35 }}
        />
      </div>

      {/* FAQ items */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="space-y-3"
        >
          {items.map((item, i) => (
            <AccordionItem
              key={item.q}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
