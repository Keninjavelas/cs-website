import { Calendar, Clock, Zap, Users, Code, Mic, Trophy, Network } from "lucide-react";
import { ieeeGlobalEvents } from "@/data/ieeeGlobalEvents";
import { IEEEEventsCarousel } from "@/components/events/ieee-events-carousel";
import { EventsCTA } from "@/components/events/events-cta";

export default async function EventsPage() {
  const displayEvents = ieeeGlobalEvents.slice(0, 15);

  return (
    <div className="relative min-h-screen">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <div
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Calendar className="h-4 w-4" />
            EVENTS & INITIATIVES
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Events &{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Engagements
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our inaugural series of technical events is in the works. Here is what is coming.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

        {/* What to expect — icon grid */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-semibold">What to Expect</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Code, label: "Workshops", desc: "Hands-on sessions on AI, web dev, cloud, and more." },
              { icon: Trophy, label: "Hackathons", desc: "24-hour build sprints with prizes and recognition." },
              { icon: Mic, label: "Tech Talks", desc: "Guest lectures from industry engineers and researchers." },
              { icon: Network, label: "Networking", desc: "Connect with peers, alumni, and professionals." },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="glass-card rounded-xl p-6 flex flex-col gap-3 hover:border-primary/30 transition-all duration-200 hover:-translate-y-1">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-white">{label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Coming soon banner */}
        <section className="mb-16">
          <div className="glass-card rounded-xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{ background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(56,189,248,0.06) 0%, transparent 70%)" }}
            />
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-5 bg-primary/10 rounded-2xl flex items-center justify-center">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3">First Events Launching Soon</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
                We are finalising our inaugural workshops and technical sessions for 2026. Join our WhatsApp community or subscribe to the newsletter to be the first to know when registrations open.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {["Workshops", "Hackathons", "Technical Talks", "Networking Events"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Register interest */}
        <section className="mb-16">
          <div className="glass-card rounded-xl p-8 max-w-2xl mx-auto text-center">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Register Your Interest</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Tell us which events you are most excited about. We will prioritise based on demand.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {["AI / ML Workshop", "Web Dev Bootcamp", "Hackathon", "Cloud Computing", "Cybersecurity Talk", "Open Source Sprint"].map((item) => (
                <span key={item} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 cursor-default select-none hover:border-primary/40 hover:text-white transition-colors">
                  {item}
                </span>
              ))}
            </div>
            <a
              href="https://chat.whatsapp.com/L4U5kjfKBJK1XgJclrUJNA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-lg shadow-primary/25"
            >
              Join Community to Vote
            </a>
          </div>
        </section>

        {/* IEEE Global Events */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-2">IEEE Global Conferences</h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed text-sm">
              As part of the global IEEE Computer Society ecosystem, these flagship conferences represent the forefront of research and innovation in computing worldwide. IEEE members get discounted access.
            </p>
          </div>
          <IEEEEventsCarousel events={displayEvents} />
        </section>

        {/* CTA */}
        <section>
          <EventsCTA />
        </section>
      </div>
    </div>
  );
}