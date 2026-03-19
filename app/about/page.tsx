import { Info, Target, Users2, Sparkles, HelpCircle, ArrowRight, CalendarDays, UserCheck, Cpu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CountUp from "@/components/count-up";
import FAQ from "@/components/about/faq";

const STATS = [
  { icon: CalendarDays, label: "Year Founded", value: 2026, prefix: "" },
  { icon: UserCheck, label: "Executive Members", value: 6, suffix: "+" },
  { icon: Cpu, label: "Events Planned", value: 10, suffix: "+" },
  { icon: Sparkles, label: "Active Since", value: 1, suffix: " year" },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <div
          className="absolute top-0 right-1/3 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Info className="h-4 w-4" />
            WHO WE ARE
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            About{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                IEEE CS
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about our mission, vision, and what makes us the premier community for computer science enthusiasts.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-12">

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-6">
          {STATS.map(({ icon: Icon, label, value, prefix, suffix }) => (
            <div key={label} className="glass-card rounded-xl p-5 text-center group hover:border-primary/30 transition-colors">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <p className="text-2xl font-bold text-white">
                <CountUp end={value} prefix={prefix ?? ""} suffix={suffix ?? ""} duration={1400} />
              </p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* What is IEEE CS */}
        <section className="glass-card rounded-xl p-8">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Info className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">What is IEEE Computer Society?</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The IEEE Computer Society is the world&apos;s premier organization for computing professionals, bringing together
                  technologists, researchers, educators, and students from around the globe.
                </p>
                <p>
                  Our Student Chapter brings the benefits of this global network to our campus, providing opportunities for
                  learning, networking, and professional development in computer science and related fields.
                </p>
                <p>
                  This is the official website of the IEEE Computer Society Student Chapter, operating under IEEE governance
                  and standards to advance technology for humanity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="glass-card rounded-xl p-8">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  To foster technical excellence and innovation through collaborative learning, hands-on workshops, and
                  exposure to cutting-edge technologies. We aim to:
                </p>
                <ul className="space-y-2 ml-4">
                  {[
                    "Provide platforms for students to explore emerging technologies",
                    "Facilitate knowledge sharing through technical workshops and seminars",
                    "Connect students with industry professionals and mentors",
                    "Organize hackathons and competitions to showcase skills",
                    "Build a supportive community of tech enthusiasts",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section className="glass-card rounded-xl p-8">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  To be the leading student organization that empowers the next generation of technology leaders through
                  excellence in education, innovation, and community engagement.
                </p>
                <p>
                  We envision a campus where every student interested in computer science has access to resources, mentorship,
                  and opportunities to grow both technically and professionally.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section>
          <div className="flex items-start gap-5 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users2 className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-3xl font-bold">What We Do</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Technical Workshops", body: "Hands-on sessions covering latest technologies, programming languages, frameworks, and industry best practices." },
              { title: "Hackathons", body: "Organize and participate in coding competitions that challenge creativity and problem-solving skills." },
              { title: "Guest Lectures", body: "Invite industry experts and researchers to share insights on trending topics and career paths." },
              { title: "Networking Events", body: "Connect students with peers, alumni, and professionals for mentorship and career opportunities." },
            ].map(({ title, body }) => (
              <div key={title} className="glass-card rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
                <p className="text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gradient divider */}
        <div
          className="h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.3), rgba(129,140,248,0.3), transparent)" }}
        />

        {/* FAQ Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <HelpCircle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-sm mt-1">Everything you need to know about IEEE CS HKBK</p>
            </div>
          </div>
          <FAQ />
        </section>

        {/* Gradient divider */}
        <div
          className="h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.3), rgba(129,140,248,0.3), transparent)" }}
        />

        {/* CTA Banner */}
        <section className="relative overflow-hidden glass-card rounded-2xl p-10 text-center">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{ background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(56,189,248,0.07) 0%, transparent 70%)" }}
          />
          {/* Corner brackets */}
          <span className="hud-corner hud-corner-tl" aria-hidden="true" />
          <span className="hud-corner hud-corner-tr" aria-hidden="true" />
          <span className="hud-corner hud-corner-bl" aria-hidden="true" />
          <span className="hud-corner hud-corner-br" aria-hidden="true" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-5">
              <Sparkles className="h-4 w-4" />
              JOIN THE CHAPTER
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to be part of something great?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              Whether you&apos;re a first-year student or a final-year engineer, there&apos;s a place for you in IEEE CS HKBK.
              Join us and start building your future today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="group bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 px-8">
                <Link href="/membership" className="flex items-center gap-2">
                  Join IEEE CS
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/20 hover:border-white/40 text-white hover:bg-white/5 px-8">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
