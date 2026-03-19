import Link from "next/link";
import { ArrowRight, Users, Award, Zap, CheckCircle2, Globe, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

export default async function HomePage() {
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
      <div
        className="fixed top-0 left-0 w-full h-screen -z-10 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed"
        style={{ backgroundImage: "url('/assets/hero-bg.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="fixed top-0 left-0 w-full h-screen z-[-5]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,10,25,0.85), rgba(10,15,30,0.85)), rgba(10,15,30,0.80)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col">
        {/* Hero Section */}
        <HeroParallax>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-24">
            <div className="max-w-4xl mx-auto">
              {/* Radial glow behind card */}
              <div
                className="absolute inset-0 -z-10 pointer-events-none"
                aria-hidden="true"
                style={{
                  background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(56,189,248,0.12) 0%, transparent 70%)",
                }}
              />
              <div className="backdrop-blur-md bg-white/[0.03] rounded-2xl border border-white/10 p-8 sm:p-12 shadow-2xl relative">
                {/* HUD corner brackets */}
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

                  <p className="text-base sm:text-lg text-sky-300/80 font-medium mb-6 animate-fade-in-delay-1">
                    Empowering <RotatingWords />
                  </p>

                  <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto drop-shadow-md animate-slide-up-delay-2">
                    Join the IEEE Computer Society Student Chapter - where innovation
                    meets collaboration. Engage in cutting-edge technical workshops,
                    hackathons, and professional development opportunities.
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

        {/* About IEEE Computer Society */}
        <section className="py-16 lg:py-24 bg-black/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About IEEE Computer Society
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              IEEE Computer Society is the world's premier computing organization, dedicated to advancing the theory, practice, and application of computing and information technologies. Our student chapter at HKBK College brings this global mission to our local community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: "Global Network", body: "Access a worldwide community of computing professionals and students aligned with IEEE's vision for technological advancement." },
              { icon: Award, title: "Technical Excellence", body: "Develop expertise through rigorous technical programs, certifications, and hands-on projects across emerging computing domains." },
              { icon: Zap, title: "Professional Growth", body: "Advance your career through networking, mentorship, industry partnerships, and professional development opportunities." },
            ].map(({ icon: Icon, title, body }, i) => (
              <Card key={title} className="glass-card border-0" style={{ animationDelay: `${i * 0.1}s` }}>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="py-16 lg:py-24 bg-black/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our Vision
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Building a thriving community of tech enthusiasts committed to excellence, innovation, and meaningful contributions to society.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Community", body: "Foster a collaborative environment where students learn, share, and grow together through peer-to-peer knowledge exchange." },
              { icon: Award, title: "Excellence", body: "Promote technical excellence through workshops, competitions, and industry interactions that push boundaries." },
              { icon: Zap, title: "Innovation", body: "Drive innovation by providing platforms for students to explore emerging technologies and create impactful solutions." },
            ].map(({ icon: Icon, title, body }) => (
              <Card key={title} className="glass-card border-0">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Foundational Milestones Section */}
      <section className="py-16 lg:py-24 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our Milestones
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key achievements in establishing our chapter and building momentum
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-muted">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg leading-tight">
                  Chapter Established
                </CardTitle>
                <span className="text-xs text-primary font-semibold">
                  <CountUp end={2026} duration={1200} />
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Official IEEE Computer Society Student Chapter formation at HKBK College
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-muted">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg leading-tight">
                  Core Team Appointed
                </CardTitle>
                <span className="text-xs text-primary font-semibold">
                  <CountUp end={2026} duration={1400} />
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Executive committee and faculty advisors onboarded
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-muted">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg leading-tight">
                  Official Website Launched
                </CardTitle>
                <span className="text-xs text-primary font-semibold">
                  <CountUp end={2026} duration={1600} />
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Digital presence established for chapter activities
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 border-muted">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Presentation className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg leading-tight">
                  Inaugural Technical Session
                </CardTitle>
                <span className="text-xs text-primary font-semibold">
                  <CountUp end={2026} duration={1800} />
                </span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  First chapter event conducted successfully
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Latest Announcements */}
      <section className="py-16 lg:py-24 bg-black/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">Latest Announcements</h2>
              <p className="text-muted-foreground">Recent chapter updates and notices</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/announcements">View All</Link>
            </Button>
          </div>

          {latestAnnouncements.length === 0 ? (
            <Card className="border-border/50">
              <CardContent className="py-10 text-center text-muted-foreground">
                No announcements published yet.
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestAnnouncements.map((announcement) => (
                <Link
                  key={announcement.id}
                  href={`/announcements/${announcement.slug}`}
                >
                  <Card className="border-primary/20 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                    <CardHeader>
                      <CardTitle className="text-xl line-clamp-2">{announcement.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-4">
                        {announcement.content.replace(/[#*[\]()_`]/g, "").slice(0, 150)}
                        {announcement.content.length > 150 && "..."}
                      </p>
                      <p className="text-xs text-muted-foreground mt-4">
                        {new Date(announcement.created_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-primary mt-3 font-medium">
                        Read More →
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-[#0B1120]/60 via-primary/20 to-[#0B1120]/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Be Part of the Beginning
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join IEEE CS at HKBK College of Engineering and help shape our journey as we build a thriving technical community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <Button
              size="lg"
              asChild
              className="bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all rounded-lg px-8 py-6 sm:px-10"
            >
              <Link href="/membership">Join IEEE CS</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-2 border-primary text-white hover:bg-primary/10 transition-all rounded-lg px-8 py-6 sm:px-10"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}

