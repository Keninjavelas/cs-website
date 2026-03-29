"use server";

import { revalidatePath } from "next/cache";
import { generateSlug } from "@/lib/slug";
import { createSupabaseServer } from "@/lib/supabase-ssr";

interface EventInput {
  title: string;
  slug?: string;
  description: string;
  event_date: string;
  location: string;
  image_url?: string;
  is_published?: boolean;
}

interface ActionResult {
  success: boolean;
  message: string;
  error?: string;
  event?: { id: string; slug: string };
}

function normalizeSlug(title: string, slug?: string) {
  const rawSlug = slug?.trim() || generateSlug(title, true);
  return generateSlug(rawSlug);
}

function revalidateEventPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/events");
  revalidatePath("/admin");
  revalidatePath("/admin/events");
  if (slug) {
    revalidatePath(`/events/${slug}`);
  }
}

export async function createEvent(input: EventInput): Promise<ActionResult> {
  try {
    if (!input.title?.trim()) {
      return { success: false, message: "Title is required", error: "VALIDATION_ERROR" };
    }
    if (!input.description?.trim()) {
      return { success: false, message: "Description is required", error: "VALIDATION_ERROR" };
    }
    if (!input.event_date) {
      return { success: false, message: "Event date is required", error: "VALIDATION_ERROR" };
    }
    if (!input.location?.trim()) {
      return { success: false, message: "Location is required", error: "VALIDATION_ERROR" };
    }

    const supabase = await createSupabaseServer();
    const normalizedSlug = normalizeSlug(input.title, input.slug);

    const { data: event, error } = await supabase
      .from("events")
      .insert([
        {
          title: input.title.trim(),
          slug: normalizedSlug,
          description: input.description.trim(),
          event_date: input.event_date,
          location: input.location.trim(),
          image_url: input.image_url?.trim() || null,
          is_published: input.is_published ?? false,
        },
      ])
      .select("id, slug")
      .single();

    if (error) {
      return {
        success: false,
        message: error.message || "Failed to create event",
        error: error.code || "DB_ERROR",
      };
    }

    revalidateEventPaths(event.slug);

    return {
      success: true,
      message: "Event created successfully",
      event,
    };
  } catch (error) {
    console.error("Create event error:", error);
    return {
      success: false,
      message: "An unexpected error occurred",
      error: "SERVER_ERROR",
    };
  }
}

export async function updateEvent(id: string, input: EventInput): Promise<ActionResult> {
  try {
    if (!id) {
      return { success: false, message: "Event ID is required", error: "VALIDATION_ERROR" };
    }
    if (!input.title?.trim()) {
      return { success: false, message: "Title is required", error: "VALIDATION_ERROR" };
    }
    if (!input.description?.trim()) {
      return { success: false, message: "Description is required", error: "VALIDATION_ERROR" };
    }
    if (!input.event_date) {
      return { success: false, message: "Event date is required", error: "VALIDATION_ERROR" };
    }
    if (!input.location?.trim()) {
      return { success: false, message: "Location is required", error: "VALIDATION_ERROR" };
    }

    const supabase = await createSupabaseServer();
    const normalizedSlug = normalizeSlug(input.title, input.slug);

    const { data: event, error } = await supabase
      .from("events")
      .update({
        title: input.title.trim(),
        slug: normalizedSlug,
        description: input.description.trim(),
        event_date: input.event_date,
        location: input.location.trim(),
        image_url: input.image_url?.trim() || null,
        is_published: input.is_published ?? false,
      })
      .eq("id", id)
      .select("id, slug")
      .single();

    if (error) {
      return {
        success: false,
        message: error.message || "Failed to update event",
        error: error.code || "DB_ERROR",
      };
    }

    revalidateEventPaths(event.slug);

    return {
      success: true,
      message: "Event updated successfully",
      event,
    };
  } catch (error) {
    console.error("Update event error:", error);
    return {
      success: false,
      message: "An unexpected error occurred",
      error: "SERVER_ERROR",
    };
  }
}
