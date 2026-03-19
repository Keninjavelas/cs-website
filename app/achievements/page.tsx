/**
 * PUBLIC ACHIEVEMENTS PAGE — Server Component
 * Fetches published achievements + media, passes to client shell
 */

import { createSupabaseServer } from "@/lib/supabase-ssr";
import { type MediaItem } from "@/lib/media-upload";
import AchievementsClient from "./client";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year?: string;
  image_url?: string;
  is_published: boolean;
  created_at: string;
  media?: MediaItem[];
}

export default async function AchievementsPage() {
  const supabase = await createSupabaseServer();

  let achievements: Achievement[] = [];
  let fetchError: string | null = null;

  try {
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) {
      fetchError = "Failed to load achievements";
    } else {
      achievements = data || [];
      for (const a of achievements) {
        const { data: mediaData } = await supabase
          .from("media")
          .select("*")
          .eq("achievement_id", a.id)
          .order("display_order", { ascending: true });
        a.media = mediaData || [];
      }
    }
  } catch {
    fetchError = "An unexpected error occurred";
  }

  return <AchievementsClient achievements={achievements} error={fetchError} />;
}
