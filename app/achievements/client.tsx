"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles, Trophy, Filter, CheckCircle2, Users, Globe, Presentation } from "lucide-react";
import { MediaGallery } from "@/components/media-gallery";
import CountUp from "@/components/count-up";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { type Achievement } from "./page";

const MILESTONES = [
  {
    icon: CheckCircle2,
    title: "Chapter Established",
    year: "2026",
    description: "Official IEEE Computer Society Student Chapter formation at HKBK College of Engineering.",
  },
  {
    icon: Users,
    title: "Core Team Appointed",
    year: "2026",
    description: "Executive committee and faculty advisors onboarded to lead the chapter.",
  },
  {
    icon: Globe,
    title: "Official Website Launched",
    year: "2026",
    description: "Digital presence established for chapter activities, events, and announcements.",
  },
  {
    icon: Presentation,
    title: "Inaugural Technical Session",
    year: "2026",
    description: "First chapter event conducted successfully, marking the start of our technical journey.",
  },
];

interface Props {
  achievements: Achievement[];
  error: string | null;
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function AchievementsClient({ achievements, error }: Props) {
  // Derive unique years for filter tabs
  const years = useMemo(() => {
    const ys = Array.from(new Set(achievements.map((a) => a.year).filter(Boolean))) as string[];
    return ys.sort((a, b) => Number(b) - Number(a));
  }, [achievements]);

  const [activeYear, setActiveYear] = useState<string>("All");

  const filtered = useMemo(
    () =>
      activeYear === "All"
        ? achievements
        : achievements.filter((a) => a.year === activeYear),
    [achievements, activeYear]
  );

  const isEmpty = achievements.length === 0;

  return (
    <div className="relative min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        {/* Background glow orbs */}
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Animated sparkle badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            IEEE CS HKBK
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
          >
            Our{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Achievements
              </span>
              {/* Gradient underline */}
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Celebrating milestones and accomplishments of IEEE Computer Society HKBK.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* ── Stats Bar ── */}
        {!isEmpty && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-3 gap-4 mb-12 -mt-6"
          >
            {[
              { label: "Achievements", value: achievements.length, suffix: "+" },
              { label: "Years Active", value: Math.max(years.length, 1), suffix: "" },
              { label: "Media Items", value: achievements.reduce((acc, a) => acc + (a.media?.length ?? 0), 0), suffix: "+" },
            ].map(({ label, value, suffix }) => (
              <div
                key={label}
                className="glass-card rounded-xl p-4 sm:p-6 text-center"
              >
                <p className="text-2xl sm:text-3xl font-bold text-primary">
                  <CountUp end={value} suffix={suffix} duration={1400} />
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* ── Error ── */}
        {error && (
          <div className="mb-8 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-center">
            {error}
          </div>
        )}

        {/* ── Foundational Milestones ── */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-semibold">Foundational Milestones</h2>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold">
              {MILESTONES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map(({ icon: Icon, title, year, description }, i) => (
              <motion.div
                key={title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={cardVariants}
                className="glass-card rounded-xl p-6 flex flex-col gap-3 group relative overflow-hidden"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-5 w-5 text-primary" />
                </div>

                <div>
                  <span className="text-xs font-semibold text-primary/80 tracking-wide">{year}</span>
                  <h3 className="text-base font-bold mt-0.5 group-hover:text-primary transition-colors leading-tight">
                    {title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Divider */}
        <div
          className="h-px w-full mb-16"
          style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.3), rgba(129,140,248,0.3), transparent)" }}
        />

        {/* ── Empty State ── */}
        {isEmpty && !error ? (
          <div className="flex flex-col items-center justify-center min-h-[500px] text-center">
            <div className="relative mb-8">
              {/* Pulsing glow ring */}
              <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping" aria-hidden="true" />
              <span className="absolute inset-0 rounded-full bg-primary/10 scale-125" aria-hidden="true" />
              <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 border border-primary/30">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Journey Begins</h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              As a newly established IEEE Computer Society Student Chapter, our
              achievements are yet to unfold. Stay connected as we build milestones
              together.
            </p>
            <div className="flex gap-4">
              <Button asChild>
                <Link href="/events">Explore Events</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/membership">Join IEEE CS</Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* ── Year Filter Tabs ── */}
            {years.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 flex-wrap mb-10"
              >
                <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                {["All", ...years].map((y) => (
                  <button
                    key={y}
                    onClick={() => setActiveYear(y)}
                    className={[
                      "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border",
                      activeYear === y
                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                        : "bg-white/5 text-muted-foreground border-white/10 hover:border-primary/40 hover:text-white",
                    ].join(" ")}
                  >
                    {y}
                  </button>
                ))}
              </motion.div>
            )}

            {/* ── Achievement Cards Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((achievement, i) => (
                <motion.div
                  key={achievement.id}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  variants={cardVariants}
                  className="glass-card rounded-xl overflow-hidden flex flex-col group relative"
                >
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 opacity-60 group-hover:opacity-100 transition-opacity" />

                  {/* Trophy icon badge — top right */}
                  <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#0B1120]/80 border border-primary/30 flex items-center justify-center backdrop-blur-sm">
                    <Trophy className="h-4 w-4 text-primary" />
                  </div>

                  {/* Media */}
                  {achievement.media && achievement.media.length > 0 && (
                    <div className="relative w-full aspect-video overflow-hidden bg-gray-900">
                      <MediaGallery media={achievement.media} />
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    {/* Year badge */}
                    {achievement.year && (
                      <span className="inline-flex items-center self-start px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/15 text-primary border border-primary/25 mb-3">
                        {achievement.year}
                      </span>
                    )}

                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>

                    <p className="text-foreground/70 leading-relaxed text-sm flex-1">
                      {achievement.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* No results for filter */}
            {filtered.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                No achievements found for {activeYear}.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
