import { Calendar, Clock } from "lucide-react";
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
            Our technical initiatives and community activities will be announced soon.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
          <div className="glass-card rounded-xl p-8 sm:p-12 text-center group">
            <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Clock className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Exciting Events Coming Soon</h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
              We are currently planning our inaugural workshops, technical sessions, and
              collaborative events. Stay tuned for updates on hackathons, guest lectures,
              hands-on coding sessions, and networking opportunities.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {["Workshops", "Hackathons", "Technical Talks", "Networking Events"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* IEEE Global Events */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-4">Explore IEEE Global Conferences</h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed">
              As part of the global IEEE Computer Society ecosystem, these flagship conferences
              represent the forefront of research and innovation in computing disciplines worldwide.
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
