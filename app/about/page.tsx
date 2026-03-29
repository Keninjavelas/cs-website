import { Info, Target, Users2, Sparkles, HelpCircle, CalendarDays, UserCheck, Cpu } from "lucide-react";
import { InnerPageBackground } from "@/components/layout/InnerPageBackground";
import { InnerPageHeroIllustration } from "@/components/layout/InnerPageHeroIllustration";
import CountUp from "@/components/count-up";
import FAQ from "@/components/about/faq";

const STATS = [
  { icon: CalendarDays, label: "Year Founded", value: 2026, prefix: "" },
  { icon: UserCheck, label: "Executive Members", value: 6, suffix: "+" },
  { icon: Cpu, label: "Events Planned", value: 10, suffix: "+" },
  { icon: Sparkles, label: "Active Since", value: 1, suffix: " year" },
];

const MISSION_POINTS = [
  "Provide platforms for students to explore emerging technologies",
  "Facilitate knowledge sharing through technical workshops and seminars",
  "Connect students with industry professionals and mentors",
  "Organise hackathons and competitions to showcase skills",
  "Build a supportive community of tech enthusiasts",
];

const WHAT_WE_DO = [
  { emoji: "🛠️", title: "Technical Workshops", body: "Hands-on sessions covering latest technologies, programming languages, frameworks, and industry best practices." },
  { emoji: "💻", title: "Hackathons", body: "Organise and participate in coding competitions that challenge creativity and problem-solving skills." },
  { emoji: "🎤", title: "Guest Lectures", body: "Invite industry experts and researchers to share insights on trending topics and career paths." },
  { emoji: "🤝", title: "Networking Events", body: "Connect students with peers, alumni, and professionals for mentorship and career opportunities." },
];

export default function AboutPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <InnerPageBackground variant="about" />
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <InnerPageHeroIllustration variant="about" />
        <div
          className="absolute top-0 right-1/3 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Info className="h-4 w-4" />
            WHO WE ARE
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            About{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">IEEE CS</span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about our mission, vision, and what makes us the premier community for computer science enthusiasts.
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-12">

        {/* Stats Strip */}
        <div className="inner-section-soft rounded-[2rem] border border-white/10 p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-6">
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
        <section className="glass-card inner-section-glass rounded-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Info className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">What is IEEE Computer Society?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Founded", value: "1946", sub: "Over 75 years of advancing computing" },
              { label: "Members", value: "60K+", sub: "Computing professionals worldwide" },
              { label: "Publications", value: "100+", sub: "Journals, magazines, and conference proceedings" },
            ].map(({ label, value, sub }) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-5 text-center">
                <p className="text-3xl font-bold text-[#38bdf8] mb-1">{value}</p>
                <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-1">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed mt-6">
            Our Student Chapter brings the benefits of this global network to HKBK campus, providing opportunities for learning, networking, and professional development in computer science and related fields.
          </p>
        </section>

        {/* Mission */}
        <section className="glass-card inner-section-soft rounded-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Our Mission</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-6">
            To foster technical excellence and innovation through collaborative learning, hands-on workshops, and exposure to cutting-edge technologies.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MISSION_POINTS.map((point) => (
              <div key={point} className="flex items-start gap-3 bg-white/5 rounded-lg p-3">
                <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
                <span className="text-sm text-muted-foreground">{point}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Vision */}
        <section className="glass-card inner-section-strong rounded-xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Our Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">Short Term</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Establish a vibrant campus community where every CS student has access to resources, mentorship, and opportunities to grow technically and professionally.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider">Long Term</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Be the leading student organisation that empowers the next generation of technology leaders through excellence in education, innovation, and community engagement.
              </p>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="inner-section-soft rounded-[2rem] border border-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users2 className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">What We Do</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHAT_WE_DO.map(({ emoji, title, body }) => (
              <div key={title} className="glass-card rounded-xl p-6 flex items-start gap-4 hover:border-primary/30 transition-colors">
                <span className="text-3xl flex-shrink-0" aria-hidden="true">{emoji}</span>
                <div>
                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gradient divider */}
        <div className="inner-divider" />

        {/* FAQ */}
        <section className="inner-section-glass rounded-[2rem] border border-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <HelpCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
              <p className="text-muted-foreground text-sm mt-0.5">Everything you need to know about IEEE CS HKBK</p>
            </div>
          </div>
          <FAQ />
        </section>

      </div>
    </div>
  );
}
