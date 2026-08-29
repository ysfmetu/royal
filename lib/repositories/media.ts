import { createClient } from "@/lib/supabase/server";
import type { DbMedia, DbMediaWithCategories } from "@/types/content";

/**
 * Fetch all published gallery media (not tied to a specific project).
 * Returns empty array if Supabase is not configured.
 */
export async function getPublishedGalleryMedia(): Promise<DbMedia[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return [];
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("media")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[media] Failed to fetch gallery media:", error.message);
      return [];
    }

    return (data ?? []) as DbMedia[];
  } catch (err) {
    console.error("[media] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return [];
  }
}

/**
 * Fetch published media for a specific category (by slug).
 * Returns media items with their full category list.
 */
export async function getPublishedMediaByCategory(categorySlug: string): Promise<DbMediaWithCategories[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return [];
  }

  try {
    const supabase = await createClient();

    // First get the category ID
    const { data: category, error: catError } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .single();

    if (catError || !category) {
      return [];
    }

    // Get media IDs in this category
    const { data: mediaJoins } = await supabase
      .from("media_categories")
      .select("media_id")
      .eq("category_id", category.id);

    if (!mediaJoins || mediaJoins.length === 0) {
      return [];
    }

    const mediaIds = mediaJoins.map((j: { media_id: string }) => j.media_id);

    // Fetch the actual media records
    const { data: mediaItems, error: mediaError } = await supabase
      .from("media")
      .select("*")
      .in("id", mediaIds)
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (mediaError || !mediaItems) {
      return [];
    }

    // For each media item, fetch its categories
    const results: DbMediaWithCategories[] = [];
    for (const item of mediaItems) {
      const { data: catJoins } = await supabase
        .from("media_categories")
        .select("category_id, categories(*)")
        .eq("media_id", item.id);

      const categories = (catJoins ?? [])
        .map((join: Record<string, unknown>) => join.categories)
        .filter(Boolean);

      results.push({
        ...(item as DbMedia),
        categories,
      } as DbMediaWithCategories);
    }

    return results;
  } catch (err) {
    console.error("[media] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return [];
  }
}
