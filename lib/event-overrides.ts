const AI_IGNITE_START = "2026-04-15T09:00:00+05:30";
const AI_IGNITE_END = "2026-04-16T17:00:00+05:30";
const AI_IGNITE_LOCATION = "CSE Seminar Hall";
const AI_IGNITE_BANNER = "/events/ai-ignite-banner.jpeg";

export function isAiIgniteEvent(event: {
  title?: string | null;
  slug?: string | null;
}) {
  const title = event.title?.toLowerCase() ?? "";
  const slug = event.slug?.toLowerCase() ?? "";

  return title.includes("ai ignite") || slug.includes("ai-ignite");
}

export function getEventDisplayDateRange(event: {
  title?: string | null;
  slug?: string | null;
  eventDate?: string | null;
}) {
  if (isAiIgniteEvent(event)) {
    return {
      startDate: AI_IGNITE_START,
      endDate: AI_IGNITE_END,
      longLabel: "15-16 April 2026",
      shortLabel: "15-16 Apr 2026",
    };
  }

  return {
    startDate: event.eventDate ?? null,
    endDate: null,
    longLabel: null,
    shortLabel: null,
  };
}

export function getEventDisplayLocation(event: {
  title?: string | null;
  slug?: string | null;
  location?: string | null;
}) {
  if (isAiIgniteEvent(event)) {
    return AI_IGNITE_LOCATION;
  }

  return event.location ?? null;
}

export function shouldHideEventRegistration(event: {
  title?: string | null;
  slug?: string | null;
}) {
  return isAiIgniteEvent(event);
}

export function getEventDisplayImage(event: {
  title?: string | null;
  slug?: string | null;
  imageUrl?: string | null;
}) {
  if (isAiIgniteEvent(event)) {
    return event.imageUrl || AI_IGNITE_BANNER;
  }

  return event.imageUrl ?? null;
}
