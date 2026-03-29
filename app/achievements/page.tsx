/**
 * PUBLIC ACHIEVEMENTS PAGE — Server Component
 * Fetches published achievements + media, passes to client shell
 */

import { createSupabaseServer } from "@/lib/supabase-ssr";
import { FALLBACK_ACHIEVEMENTS } from "@/lib/curated-content";
import { type MediaItem } from "@/lib/media-upload";
import AchievementsClient from "./client";

export const dynamic = "force-dynamic";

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

      const achievementIds = achievements.map((achievement) => achievement.id);

      if (achievementIds.length > 0) {
        const { data: mediaData } = await supabase
          .from("media")
          .select("*")
          .in("achievement_id", achievementIds)
          .order("display_order", { ascending: true });

        const mediaByAchievement = new Map<string, MediaItem[]>();

        for (const item of mediaData || []) {
          if (!item.achievement_id) continue;

          const existing = mediaByAchievement.get(item.achievement_id) || [];
          existing.push(item);
          mediaByAchievement.set(item.achievement_id, existing);
        }

        achievements = achievements.map((achievement) => ({
          ...achievement,
          media: mediaByAchievement.get(achievement.id) || [],
        }));
      }
    }
  } catch {
    fetchError = "An unexpected error occurred";
  }

  for (const fallbackAchievement of FALLBACK_ACHIEVEMENTS) {
    const alreadyPresent = achievements.some(
      (achievement) =>
        achievement.title.toLowerCase() === fallbackAchievement.title.toLowerCase()
    );

    if (!alreadyPresent) {
      achievements.unshift(fallbackAchievement);
    }
  }

  return <AchievementsClient achievements={achievements} error={fetchError} />;
}
