import type { MediaItem } from "@/lib/media-upload";

export const MISPLACED_EVENT_SLUGS = [
  "hkbk-oracle-center-of-excellence-inauguration",
];

export const FALLBACK_ACHIEVEMENTS: Array<{
  id: string;
  title: string;
  description: string;
  year: string;
  image_url?: string;
  is_published: boolean;
  created_at: string;
  media?: MediaItem[];
}> = [
  {
    id: "fallback-achievement-oracle-inauguration",
    title: "Inauguration of Oracle Center of Excellence in HKBK",
    description:
      "HKBK College of Engineering inaugurated the Oracle Center of Excellence on March 26, 2026, marking a major milestone for the chapter and the campus technology ecosystem.",
    year: "2026",
    is_published: true,
    created_at: "2026-03-26T10:00:00+05:30",
    media: [],
  },
];
