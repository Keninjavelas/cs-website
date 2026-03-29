import { ExternalLink, Users, FileText, ArrowRight } from "lucide-react";
import { InnerPageBackground } from "@/components/layout/InnerPageBackground";
import { InnerPageHeroIllustration } from "@/components/layout/InnerPageHeroIllustration";
import { NewsletterCard } from "@/components/newsletter/newsletter-card";

export default function MembershipPage() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <InnerPageBackground variant="membership" />
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <InnerPageHeroIllustration variant="membership" />
        <div
          className="absolute top-0 right-1/3 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Users className="h-4 w-4" />
            JOIN THE COMMUNITY
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Membership
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our community and connect with the global IEEE network.
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

      {/* Two Types of Membership */}
      <div className="inner-section-soft rounded-[2rem] border border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* IEEE Global Membership */}
        <div className="glass-card rounded-xl p-8">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <ExternalLink className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">IEEE Global Membership</h2>
          <p className="text-muted-foreground text-sm mb-6">Become a member of the worldwide IEEE organization</p>
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold">Benefits Include:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Access to IEEE Xplore Digital Library",
                "Discounts on IEEE conferences and publications",
                "Networking with 400,000+ professionals worldwide",
                "Career resources and job board access",
                "Professional development opportunities",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="https://www.ieee.org/membership"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
          >
            Join IEEE <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </div>

        {/* Chapter Membership */}
        <div className="glass-card rounded-xl p-8 border-primary/30">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-1">Chapter Membership</h2>
          <p className="text-muted-foreground text-sm mb-6">Join our WhatsApp Community (Free & Instant)</p>
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold">Chapter Benefits:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                "Register for all chapter events and workshops",
                "Access to technical resources and materials",
                "Participate in hackathons and competitions",
                "Connect with peers and mentors locally",
                "Contribute to community projects",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="https://chat.whatsapp.com/L4U5kjfKBJK1XgJclrUJNA"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
          >
            Join the IEEE CS WhatsApp Community
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Newsletter */}
      <div className="inner-section-glass rounded-[2rem] border border-white/10 p-6 sm:p-8 mt-8 mb-16">
        <NewsletterCard />
      </div>

      {/* Important Note */}
      <div className="glass-card inner-section-strong rounded-[2rem] p-6 mb-16">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">Important Note</h3>
            <p className="text-muted-foreground">
              <strong>Chapter membership is free and instant</strong> — just click the button above to join our WhatsApp Community and participate in all our local events and activities.
            </p>
            <p className="text-muted-foreground">
              IEEE global membership is optional but highly recommended for additional benefits like access to IEEE Xplore and professional networking opportunities.
            </p>
          </div>
        </div>
      </div>

      {/* About IEEE */}
      <div className="inner-divider" />

      <section className="inner-section-soft rounded-[2rem] border border-white/10 p-6 sm:p-8 mt-16">
        <h2 className="text-2xl font-bold mb-6 text-center">About IEEE</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {[
            { value: "400K+", label: "Members Worldwide", sub: "Professionals across 160+ countries" },
            { value: "60K+", label: "CS Society Members", sub: "The largest IEEE society" },
            { value: "1884", label: "Founded", sub: "Over 140 years of advancing technology" },
          ].map(({ value, label, sub }) => (
            <div key={label} className="glass-card rounded-xl p-6 text-center">
              <p className="text-3xl font-bold text-[#38bdf8] mb-1">{value}</p>
              <p className="text-sm font-semibold text-white mb-1">{label}</p>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </div>
          ))}
        </div>
        <div className="glass-card rounded-xl p-6 max-w-3xl mx-auto">
          <p className="text-muted-foreground leading-relaxed text-sm">
            IEEE (Institute of Electrical and Electronics Engineers) is the world&apos;s largest technical professional organisation dedicated to advancing technology for the benefit of humanity. Our Student Chapter is part of this global network, bridging academic learning and professional excellence.
          </p>
        </div>
      </section>
      </div>
    </div>
  );
}
