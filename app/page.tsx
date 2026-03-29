import { createSupabaseServer } from "@/lib/supabase-ssr";
import { MISPLACED_EVENT_SLUGS } from "@/lib/curated-content";
import HomeExperience, {
  type AnnouncementPreview,
  type EventPreview,
} from "@/components/home/HomeExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createSupabaseServer();
  const { data } = await supabase
    .from("announcements")
    .select("id, title, slug, content, created_at")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(3);

  const latestAnnouncements: AnnouncementPreview[] = data || [];

  const { data: eventsData } = await supabase
    .from("events")
    .select("id, title, slug, description, event_date, location")
    .eq("is_published", true)
    .order("event_date", { ascending: true })
    .limit(3);

  const eventIds = (eventsData || []).map((event) => event.id);
  let eventImageMap = new Map<string, string>();

  if (eventIds.length > 0) {
    const { data: mediaData } = await supabase
      .from("media")
      .select("event_id, file_url, file_type, display_order")
      .in("event_id", eventIds)
      .eq("file_type", "image")
      .order("display_order", { ascending: true });

    const firstImages = new Map<string, string>();
    for (const item of mediaData || []) {
      if (item.event_id && !firstImages.has(item.event_id)) {
        firstImages.set(item.event_id, item.file_url as string);
      }
    }
    eventImageMap = firstImages;
  }

  const featuredEvents: EventPreview[] = (eventsData || [])
    .filter((event) => !MISPLACED_EVENT_SLUGS.includes(event.slug))
    .map((event) => ({
      id: event.id,
      title: event.title,
      slug: event.slug,
      description: event.description,
      event_date: event.event_date || null,
      location: event.location || null,
      image_url: eventImageMap.get(event.id) || null,
    }));

  return (
    <HomeExperience
      latestAnnouncements={latestAnnouncements}
      featuredEvents={featuredEvents}
    />
  );
}
