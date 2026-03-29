"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  Globe,
  Mail,
  MapPin,
  Network,
  Search,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroParallax from "@/components/hero-parallax";
import { extractEventWebsite } from "@/lib/event-content";
import {
  isPlaceholderEventDate,
  isPlaceholderEventLocation,
} from "@/lib/event-placeholders";
import RotatingWords from "@/components/rotating-words";

export interface AnnouncementPreview {
  id: string;
  title: string;
  slug: string;
  content: string;
  created_at: string;
}

export interface EventPreview {
  id: string;
  title: string;
  slug: string;
  description: string;
  event_date?: string | null;
  location?: string | null;
  image_url?: string | null;
}

interface HomeExperienceProps {
  latestAnnouncements: AnnouncementPreview[];
  featuredEvents: EventPreview[];
}

type SectionId =
  | "hero"
  | "about"
  | "join"
  | "events"
  | "announcements"
  | "newsletter";

const SECTION_ORDER: Array<{ id: SectionId; label: string }> = [
  { id: "hero", label: "Start" },
  { id: "about", label: "About" },
  { id: "join", label: "Why Join" },
  { id: "announcements", label: "Updates" },
  { id: "events", label: "Events" },
  { id: "newsletter", label: "Newsletter" },
];

const ABOUT_BENEFITS = [
  {
    icon: Globe,
    title: "Global Network",
    body: "Access a worldwide community of computing professionals aligned with IEEE's vision for technological advancement.",
  },
  {
    icon: Award,
    title: "Technical Excellence",
    body: "Develop expertise through rigorous technical programs, certifications, and hands-on projects.",
  },
  {
    icon: Zap,
    title: "Professional Growth",
    body: "Advance your career through networking, mentorship, industry partnerships, and development opportunities.",
  },
];

const WHY_JOIN = [
  {
    icon: BookOpen,
    title: "Stay Technically Relevant",
    body: "Access the latest journals, publications, and conference proceedings to keep pace with rapidly evolving technologies.",
  },
  {
    icon: Award,
    title: "Career Resources and Recognition",
    body: "IEEE career tools, certifications, and recognition programmes keep your professional trajectory moving forward.",
  },
  {
    icon: Network,
    title: "Professional Networking",
    body: "Build a network of IEEE members who share your interests across your profession, industry, or research area.",
  },
  {
    icon: Globe,
    title: "IEEE Chapters",
    body: "Engage with peers through informative technical meetings, local events, and chapter-exclusive activities.",
  },
  {
    icon: Bell,
    title: "Member Discounts",
    body: "Savings on IEEE books, journals, conferences, standards, and society memberships add up quickly.",
  },
  {
    icon: Search,
    title: "Global Benefits Finder",
    body: "Use the IEEE Global Benefits Finder to uncover member benefits most relevant to your career plans.",
  },
];

const stats = [
  { value: "60K+", label: "Global Members" },
  { value: "400+", label: "Student Chapters" },
  { value: "100+", label: "Publications" },
  { value: "2026", label: "HKBK Founded" },
];

const sectionMotion: Record<SectionId, object> = {
  hero: { opacity: 1, y: 0, scale: 1 },
  about: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
  join: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  events: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  announcements: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
  newsletter: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const sectionInitial: Record<SectionId, object> = {
  hero: { opacity: 1, y: 0, scale: 1 },
  about: { opacity: 0, y: 42 },
  join: { opacity: 0, y: 54 },
  events: { opacity: 0, y: 46, scale: 0.98 },
  announcements: { opacity: 0, x: 54 },
  newsletter: { opacity: 0, scale: 0.96 },
};

export default function HomeExperience({
  latestAnnouncements,
  featuredEvents,
}: HomeExperienceProps) {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("hero");

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(value);
  });

  useEffect(() => {
    const handleScroll = () => {
      const midpoint = window.innerHeight * 0.42;
      let currentSection: SectionId = "hero";

      for (const section of SECTION_ORDER) {
        const element = document.getElementById(section.id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= midpoint) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const auroraStyle = {
    opacity: 0.7 + progress * 0.25,
    transform: `translate3d(0, ${progress * 80}px, 0) scale(${1 + progress * 0.08})`,
  };

  const auroraSecondaryStyle = {
    opacity: 0.45 + progress * 0.2,
    transform: `translate3d(0, ${progress * -60}px, 0) rotate(${progress * 12}deg)`,
  };

  const formatEventDate = (eventDate?: string | null) => {
    if (isPlaceholderEventDate(eventDate)) {
      return "Date to be announced";
    }

    return new Date(eventDate).toLocaleDateString("en-IN", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="relative overflow-x-clip">
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed home-campus-sway"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(7,12,24,0.18) 0%, rgba(7,12,24,0.32) 100%), url('/assets/hero-bg.jpg')",
          backgroundPosition: "center center",
        }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(5,10,25,0.55),rgba(9,15,29,0.48),rgba(6,10,22,0.72))]"
        aria-hidden="true"
      />
      <div className="home-aurora home-aurora-primary" style={auroraStyle} aria-hidden="true" />
      <div
        className="home-aurora home-aurora-secondary"
        style={auroraSecondaryStyle}
        aria-hidden="true"
      />
      <div className="home-grid-overlay" aria-hidden="true" />

      <div className="home-progress-rail hidden xl:flex" aria-hidden="true">
        <div className="home-progress-track">
          <div
            className="home-progress-fill"
            style={{ transform: `scaleY(${Math.max(progress, 0.03)})` }}
          />
        </div>
        <div className="flex flex-col gap-4">
          {SECTION_ORDER.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`home-progress-node ${
                activeSection === section.id ? "is-active" : ""
              }`}
            >
              <span className="home-progress-dot" />
              <span className="home-progress-label">{section.label}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-col">
        <motion.section
          id="hero"
          initial={sectionInitial.hero}
          animate={sectionMotion.hero}
          className="scroll-mt-24"
        >
          <HeroParallax>
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-24">
              <div className="max-w-4xl mx-auto">
                <div
                  className="absolute inset-0 -z-10 pointer-events-none"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(ellipse 72% 60% at 50% 50%, rgba(56,189,248,0.16) 0%, transparent 70%)",
                  }}
                />
                <div className="backdrop-blur-md bg-white/[0.03] rounded-2xl border border-white/10 p-8 sm:p-12 shadow-2xl relative">
                  <span className="hud-corner hud-corner-tl" aria-hidden="true" />
                  <span className="hud-corner hud-corner-tr" aria-hidden="true" />
                  <span className="hud-corner hud-corner-bl" aria-hidden="true" />
                  <span className="hud-corner hud-corner-br" aria-hidden="true" />
                  <div className="text-center">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-blue-500/20 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/30 shadow-lg animate-fade-in">
                      <Zap className="h-4 w-4" />
                      <span>Official IEEE CS Student Chapter</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4 animate-fade-in-delay-1">
                      <span className="text-white drop-shadow-lg">Advancing Technology</span>
                      <span
                        className="block text-[#38bdf8] mt-2"
                        style={{ textShadow: "0 0 10px rgba(56,189,248,0.5)" }}
                      >
                        For Humanity
                      </span>
                    </h1>
                    <p className="text-base sm:text-lg text-sky-300/80 font-medium mb-6 animate-fade-in-delay-1">
                      Empowering <RotatingWords />
                    </p>
                    <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md animate-slide-up-delay-2">
                      Join the IEEE Computer Society Student Chapter where innovation
                      meets collaboration. Engage in cutting-edge technical
                      workshops, hackathons, and professional development.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-slide-up-delay-3">
                      <Button
                        size="lg"
                        asChild
                        className="group relative bg-gradient-to-r from-primary via-blue-500 to-primary bg-[length:200%_100%] text-white hover:bg-[position:100%_0] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 rounded-lg px-8 py-6 sm:px-10 hover:scale-105 transform overflow-hidden"
                      >
                        <Link href="/events" className="flex items-center gap-2">
                          <span>Explore Events</span>
                          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        asChild
                        className="group border-2 border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 rounded-lg px-8 py-6 sm:px-10 hover:scale-105 transform"
                      >
                        <Link href="/membership" className="flex items-center gap-2">
                          <span>Join IEEE CS</span>
                          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </HeroParallax>
        </motion.section>

        <motion.section
          id="about"
          initial={sectionInitial.about}
          whileInView={sectionMotion.about}
          viewport={{ once: true, margin: "-15%" }}
          className="py-16 lg:py-24 bg-black/35 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                  <Globe className="h-3.5 w-3.5" />
                  About IEEE CS
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  The world&apos;s premier computing organisation on your campus
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  IEEE Computer Society is a global community of 60,000+
                  computing professionals. Our student chapter at HKBK College
                  brings that network directly to you with workshops,
                  competitions, and career resources.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map(({ value, label }, index) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ duration: 0.45, delay: index * 0.07 }}
                      className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
                    >
                      <p className="text-2xl font-bold text-[#38bdf8]">{value}</p>
                      <p className="text-xs text-muted-foreground mt-1">{label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                {ABOUT_BENEFITS.map(({ icon: Icon, title, body }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="flex items-start gap-4 glass-card rounded-xl p-5"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="join"
          initial={sectionInitial.join}
          whileInView={sectionMotion.join}
          viewport={{ once: true, margin: "-12%" }}
          className="py-16 lg:py-24 bg-black/25 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Users className="h-3.5 w-3.5" />
                Why Join
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">
                Why Join IEEE CS?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Six reasons thousands of students choose IEEE every year.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_JOIN.map(({ icon: Icon, title, body }, index) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 42, rotateX: -8 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-card rounded-xl p-6 flex flex-col gap-3 hover:border-primary/30 transition-all duration-200 hover:-translate-y-1"
                >
                  <span
                    className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6 text-cyan-300" />
                  </span>
                  <h3 className="font-semibold text-white text-base leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="announcements"
          initial={sectionInitial.announcements}
          whileInView={sectionMotion.announcements}
          viewport={{ once: true, margin: "-12%" }}
          className="py-16 lg:py-24 bg-black/30 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-1">
                  Latest Announcements
                </h2>
                <p className="text-muted-foreground text-sm">
                  Recent chapter updates and notices
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/announcements">View All</Link>
              </Button>
            </div>
            {latestAnnouncements.length === 0 ? (
              <div className="glass-card rounded-xl py-12 text-center text-muted-foreground">
                No announcements published yet. Check back soon.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {latestAnnouncements.map((a, index) => (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-8%" }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                  >
                    <Link href={`/announcements/${a.slug}`} className="group">
                      <div className="glass-card rounded-xl p-6 h-full flex flex-col hover:border-primary/30 transition-all duration-200 hover:-translate-y-1">
                        <p className="text-xs text-muted-foreground mb-3">
                          {new Date(a.created_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                        <h3 className="font-semibold text-white text-lg leading-snug mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {a.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3 flex-1 leading-relaxed">
                          {a.content.replace(/[#*[\]()_`]/g, "").slice(0, 150)}
                          {a.content.length > 150 ? "..." : ""}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                          Read more <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.section>

        <motion.section
          id="events"
          initial={sectionInitial.events}
          whileInView={sectionMotion.events}
          viewport={{ once: true, margin: "-12%" }}
          className="py-16 lg:py-24 bg-black/20 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Live Events Feed
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                  Upcoming Chapter Events
                </h2>
                <p className="text-muted-foreground max-w-2xl">
                  Newly published events from the admin dashboard appear here
                  automatically for visitors to explore.
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="/events">View All Events</Link>
              </Button>
            </div>

            {featuredEvents.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center text-muted-foreground">
                No published events yet. As soon as the admin publishes one, it
                will show up here.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {featuredEvents.map((event, index) => {
                  const { cleanDescription } = extractEventWebsite(event.description);

                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-8%" }}
                      transition={{ duration: 0.45, delay: index * 0.08 }}
                    >
                      <Link href={`/events/${event.slug}`} className="group block h-full">
                        <article className="glass-card rounded-2xl overflow-hidden h-full border border-white/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                          <div className="relative h-52 overflow-hidden">
                            {event.image_url ? (
                              <Image
                                src={event.image_url}
                                alt={event.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 33vw"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.28),rgba(8,15,33,0.94))]" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050a19] via-[#050a19]/45 to-transparent" />
                            <div className="absolute left-5 right-5 bottom-5">
                              <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/90 mb-2">
                                IEEE CS Chapter
                              </p>
                              <h3 className="text-xl font-semibold text-white leading-snug">
                                {event.title}
                              </h3>
                            </div>
                          </div>
                          <div className="p-6 flex flex-col gap-4">
                            <div className="flex flex-col gap-2 text-sm text-slate-300">
                              <div className="flex items-center gap-2">
                                <CalendarDays className="h-4 w-4 text-primary" />
                                <span>{formatEventDate(event.event_date)}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span>
                                  {isPlaceholderEventLocation(event.location)
                                    ? "Venue to be announced"
                                    : event.location}
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                              {cleanDescription}
                            </p>
                            <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                              Explore event <ArrowRight className="h-4 w-4" />
                            </span>
                          </div>
                        </article>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </motion.section>

        <motion.section
          id="newsletter"
          initial={sectionInitial.newsletter}
          whileInView={sectionMotion.newsletter}
          viewport={{ once: true, margin: "-10%" }}
          className="py-12 bg-black/25 border-y border-white/5 scroll-mt-24"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white">Stay in the loop</p>
                <p className="text-sm text-muted-foreground">
                  Subscribe to our newsletter for events, updates, and
                  opportunities.
                </p>
              </div>
            </div>
            <Button asChild className="flex-shrink-0 gap-2 btn-glow">
              <Link href="/newsletter">
                <Mail className="h-4 w-4" />
                Subscribe
              </Link>
            </Button>
          </div>
        </motion.section>

      </div>
    </div>
  );
}
