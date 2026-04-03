import { ArrowRight, Calendar, Clock, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { InnerPageBackground } from "@/components/layout/InnerPageBackground";
import { InnerPageHeroIllustration } from "@/components/layout/InnerPageHeroIllustration";
import { MISPLACED_EVENT_SLUGS } from "@/lib/curated-content";
import { extractEventWebsite } from "@/lib/event-content";
import {
  getEventDisplayDateRange,
  getEventDisplayLocation,
} from "@/lib/event-overrides";
import {
  isPlaceholderEventDate,
  isPlaceholderEventLocation,
} from "@/lib/event-placeholders";
import { createSupabaseServer } from "@/lib/supabase-ssr";
import { ieeeGlobalEvents } from "@/data/ieeeGlobalEvents";
import { IEEEEventsCarousel } from "@/components/events/ieee-events-carousel";

interface EventRecord {
  id: string;
  title: string;
  slug: string;
  description: string;
  event_date: string | null;
  location: string | null;
}

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const supabase = await createSupabaseServer();
  const displayEvents = ieeeGlobalEvents.slice(0, 15);

  const { data } = await supabase
    .from("events")
    .select("id, title, slug, description, event_date, location")
    .eq("is_published", true)
    .order("event_date", { ascending: true })
    .limit(12);

  const chapterEvents: EventRecord[] = (data || []).filter(
    (event) => !MISPLACED_EVENT_SLUGS.includes(event.slug)
  );

  const UPCOMING_TYPES = [
    { emoji: "🛠️", label: "Workshops" },
    { emoji: "💻", label: "Hackathons" },
    { emoji: "🎤", label: "Technical Talks" },
    { emoji: "🤝", label: "Networking Events" },
    { emoji: "🏆", label: "Competitions" },
    { emoji: "📚", label: "Study Sessions" },
  ];

  const formatEventDate = (eventDate: string | null) => {
    if (!eventDate || isPlaceholderEventDate(eventDate)) {
      return "Date to be announced";
    }

    return new Date(eventDate).toLocaleString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const getEventCardMeta = (event: EventRecord) => {
    const dateOverride = getEventDisplayDateRange({
      title: event.title,
      slug: event.slug,
      eventDate: event.event_date,
    });
    const displayDate = dateOverride.startDate ?? event.event_date;
    const displayLocation = getEventDisplayLocation({
      title: event.title,
      slug: event.slug,
      location: event.location,
    });

    return {
      displayDate,
      displayLocation,
      dateLabel: dateOverride.longLabel ?? formatEventDate(displayDate),
      badgeDateLabel: dateOverride.shortLabel
        ?? (isPlaceholderEventDate(displayDate)
          ? "TBA"
          : new Date(displayDate!).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })),
    };
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <InnerPageBackground variant="events" />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#050a19] via-[#0a0f1e] to-transparent py-20 lg:py-28">
        <InnerPageHeroIllustration variant="events" />
        <div
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Calendar className="h-4 w-4" />
            EVENTS &amp; INITIATIVES
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
            Events &amp;{" "}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Engagements
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-blue-400 to-cyan-400 rounded-full" />
            </span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore live chapter events, upcoming activities, and global IEEE
            conferences from one place.
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <section className="inner-section-soft rounded-[2rem] border border-white/10 p-6 sm:p-8 mb-16">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-2xl font-bold">What to Expect</h2>
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold">
              {UPCOMING_TYPES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {UPCOMING_TYPES.map(({ emoji, label }) => (
              <div
                key={label}
                className="glass-card rounded-xl p-4 text-center hover:border-primary/30 transition-all hover:-translate-y-1"
              >
                <span className="text-3xl block mb-2" aria-hidden="true">
                  {emoji}
                </span>
                <p className="text-xs font-medium text-white/80">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="inner-section-glass rounded-[2rem] border border-white/10 p-6 sm:p-8 mb-16">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Clock className="h-3.5 w-3.5" />
                Live From Admin
              </div>
              <h2 className="text-2xl font-bold mb-2">Upcoming Chapter Events</h2>
              <p className="text-muted-foreground max-w-3xl">
                These events are pulled directly from the admin dashboard, so
                new edits and newly published events show up here automatically.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/membership">Join the Community</Link>
            </Button>
          </div>

          {chapterEvents.length === 0 ? (
            <div className="glass-card rounded-xl p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Clock className="h-10 w-10 text-primary" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-2xl font-bold mb-2">Inaugural Events Coming Soon</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We are planning our first series of workshops, hackathons, and
                  guest lectures. Join our WhatsApp community or subscribe to the
                  newsletter to be the first to know when registrations open.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="sm" className="gap-2">
                    <Link href="/membership">
                      Join Community
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="gap-2">
                    <Link href="/newsletter">Get Notified</Link>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {chapterEvents.map((event) => {
                const { cleanDescription, websiteUrl } = extractEventWebsite(event.description);
                const { displayLocation, dateLabel, badgeDateLabel } = getEventCardMeta(event);

                return (
                  <article
                    key={event.id}
                    className="glass-card rounded-2xl p-6 border border-white/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-[0.2em]">
                        Chapter Event
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {badgeDateLabel}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-white mb-3">
                      {event.title}
                    </h3>

                    <div className="space-y-2 text-sm text-slate-300 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span>{dateLabel}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>
                          {isPlaceholderEventLocation(displayLocation)
                            ? "Venue to be announced"
                            : displayLocation}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4 flex-1">
                      {cleanDescription}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-6">
                      <Button asChild size="sm" className="gap-2">
                        <Link href={`/events/${event.slug}`}>
                          View Details
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      {websiteUrl && (
                        <Button asChild size="sm" variant="outline" className="gap-2">
                          <a href={websiteUrl} target="_blank" rel="noopener noreferrer">
                            Event Website
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <div className="inner-divider" />

        <section className="inner-section-strong rounded-[2rem] border border-white/10 p-6 sm:p-8 mb-16">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
              <Calendar className="h-3.5 w-3.5" />
              Global Stage
            </div>
            <h2 className="text-2xl font-bold mb-2">IEEE Global Conferences</h2>
            <p className="text-muted-foreground max-w-3xl leading-relaxed">
              As part of the global IEEE Computer Society ecosystem, these
              flagship conferences represent the forefront of research and
              innovation in computing disciplines worldwide.
            </p>
          </div>
          <IEEEEventsCarousel events={displayEvents} />
        </section>

        <section className="glass-card inner-section-glass rounded-2xl p-8 lg:p-12 text-center border-primary/20">
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(56,189,248,0.05) 0%, transparent 70%)",
            }}
          />
          <h2 className="text-2xl font-bold mb-3">Be Among the First</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Join our chapter now and help shape the direction of future events,
            hackathons, and chapter initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="gap-2">
              <Link href="/membership">Join the Chapter</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="gap-2">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
