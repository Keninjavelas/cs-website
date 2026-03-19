import Link from "next/link";
import { ArrowRight, Users, Award, Zap, Globe, Presentation, CheckCircle2, Mail, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createSupabaseServer } from "@/lib/supabase-ssr";
import HeroParallax from "@/components/hero-parallax";
import CountUp from "@/components/count-up";
import RotatingWords from "@/components/rotating-words";

export const dynamic = "force-dynamic";

interface AnnouncementPreview {
  id: string;
  title: string;
  slug: string;
  content: string;
  created_at: string;
}

nc function HomePage() {
  const supabase = await createSupabaseServer();
  const { data } = await supabase
    .from("announcements")
    .select("id, title, slug, content, created_at")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(3);

  const latestAnnouncements: AnnouncementPreview[] = data || [];

  return (
    <div className="relative">
      {/* Fixed campus background */}
      <div
        cl bg-no-repeat bg-scroll md:bg-fixed"
        style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
        aria-hidden="true"
      />
      <div
        cl"
        style={{ background: "linear-gradient(to bottom, rgba(5,10,25,0.85), rgba(10,15,30,0.85)), rgba(10,15,30,0.80)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">

        {/* ── HERO ── */}
        <HeroParallax>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-24">
            <div className="max-w-4xl mx-auto">
              <div
                className="absolute inset-0 -z-10 pointer-events-none"
                aria-hidden="true"
                style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(56,189,248,0.12) 0%, transparent 70%)" }}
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
                    <span className="block text-[#38bdf8] mt-2" style={{ textShadow: "0 0 10px rgba(56,189,248,0.5)" }}>For Humanity</span>
                  </h1>
                  <p className="text-base sm:te">
                    Empowering <RotatingWords />
                  </p>
                  <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md animate-slide-up-delay-2">
                    Join the IEEE Computer Society Student Chapter — where innovation meets collaboration. Engage in cutting-edge technical workshops, hackathons, and professional development.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-slide-up-delay-3">
                    <Button size="lg" asChild className="group relative bg-gradient-to-r from-primary via-blue-500 to-primary bg-[length:200%_100%] text-white hover:bg-[position:100%_0] shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 rounded-lg px-8 py-6 sm:px-10 hover:scale-105 transform overflow-hidden">
                      <Link href="/events" className="flex items-center gap-2">
                        <span>Explore Events</span>
                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="group border-2 border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300 rounded-lg px-8 py-6 sm:px-10 hover:scale-105 transform">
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

        {/* ── WHAT IS IEEE CS — two-column layout ── */}
        <section className="py-16 lg:py-24 bg-black/35">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: text */}
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                  <Globe className="h-3.5 w-3.5" />
                  About IEEE CS
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  The world's premier computing organisation — on your campus
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  IEEE Computer Society is a global community of 60,000+ computing professionals. Our student chapter at HKBK College brings that network directly to you — with workshops, competitions, and career resources.
                </p>
                <div c">
                  {[
                    { value: "60K+", label: "Global Members" },
                    { value: "400+", label: "Student Chapters" },
                    { value: "100+", label: "Publications" },
                    { value: "2026", label: "HKBK Founded" },
                  ].map(({ value, label }) => (
                    <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-[#38>
                      <p className="text-xs text-muted-foreground mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Right: benefit cards */}
              <div className="space-y-4">
                {[
                  { icon: Globe, title: "Global Network", body: "Access a worldwide community of computing professionals aligned with IEEE's vision for technological advancement." },
                  { icon: Award, title: "Technical Excellence", body: "Develop expertise through rigorous technical programs, certifications, and hands-on projects." },
                  { icon: Zap, title: "Professional Growth", body: "Advance your career through networking, mentorship, industry partnerships, and development opportunities." },
                ].map(({ icon: Icon, title, body }) => (
                  <div key={title} className="flex items-start gap-4 glass-card rounded-xl p-5">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── W JOIN — icon grid inspired by the screenshot ── */}
        <section className="py-16 lg:py-24 bg-black/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Users className="h-3.5 w-3.5" />
                Why Join
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">Why Join IEEE CS?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Six reasons thousands of students choose IEEE every year.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  emoji: "📚",
                  title: "Stay Technically Relevant",
              rence proceedings to keep pace with rapidly evolving technologies.",
                },
                {
                  emoji: "🏆",
                  title: "Career Resources & Recognition",
                  body: "Leadership is a skill built over time. IEEE career tools, certifications, and recognition programmes keep your trajectory moving.",
                },
                {
                  emoji: "🤝",
                  title: "Professional Networking",
                  body: "Build a network of IEEE members who share your interests — across your profession, industry, or research area.",
                },
                {
                  emoji: "🌐",
                  title: "IEEE Chapters",
                  body: "Engage with peers through informative technical meetings, local events, and chapter-exclusive activities.",
                },
                {
                  emoji: "💰",
                  title: "Member Discounts",
, eBooks, journals, conferences, standards, and society memberships.",
                },
                {
                  emoji: "🔍",
                  title: "Global Benefits Finder",
                  body: "Use IEEE's Global Benefits Finder to uncover the member benefits most relevant to your career plans.",
                },
              ].map(({ emoji, title, body }) => (
                <div
                  key={title}
                group hover:border-primary/30 transition-all duration-200 hover:-translate-y-1"
                >
                  <span className="text-3xl" aria-hidden="true">{emoji}</span>
                  <h3 className="font-semibold text-white text-base leading-snug">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LATEST ANNOUNCEMENTS ── */}
        <section className="py-16 lg:py-24 bg-black/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-1">Latest Announcements</h2>
                <p className="text-muted-foreground text-sm">Recent chapter updates and notices</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href="ents">View All →</Link>
              </Button>
            </div>

            {latestAnnouncements.length === 0 ? (
              <div className="glass-card rounded-xl py-12 text-center text-muted-foreground">
                No announcements published yet — check back soon.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {latestAnnouncements.map((a) => (
                  <Link key={a.id} href={`/announcements/${a.slug}`} ="group">
                    <div className="glass-card rounded-xl p-6 h-full flex flex-col hover:border-primary/30 transition-all duration-200 hover:-translate-y-1">
                      <p className="text-xs text-muted-foreground mb-3">
                        {new Date(a.created_at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </p>
                      <h3 className="font-semibold text-white text-lg leadingt-primary transition-colors">{a.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 flex-1 leading-relaxed">
                        {a.content.replace(/[#*[\]()_`]/g, "").slice(0, 150)}{a.content.length > 150 && "…"}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                        Read more <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── NEWSLETTER STRIP ── */}
        <section className="py-12 bg-black/25 border-y border-white/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-white">Stay in the loop</p>
                <p className="text-sm text-muted-foreground">Subscribe to our newsletter for events, updates, and opportunities.</p>
              </div>
            </div>
            <Button asChild className="flex-shrink-0 gap-2">
              <Link href="/newsletter">
                <Mail className="h-4 w-4" />
                Subscribe
              </Link>
            </Button>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="py-16 lg:py-24 bg-gradient-to-r from-[#0B1120]/60 via-primary/20 to-[#0B1120]/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Be Part of the Beginning</h2>
            <p class-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join IEEE CS at HKBK College of Engineering and help shape our journey as we build a thriving technical community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <Button size="lg" asChild className="bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all rounded-lg px-8 py-6 sm:px-10">
                <Link href="/membership">Join IEEE CS</Link>
            </Button>
              <Button size="lg" variant="outline" asChild className="border-2 border-primary text-white hover:bg-primary/10 transition-all rounded-lg px-8 py-6 sm:px-10">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
