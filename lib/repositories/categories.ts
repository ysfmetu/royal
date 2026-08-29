import { createClient } from "@/lib/supabase/server";
import type { DbCategory } from "@/types/content";

/**
 * Fetch all categories ordered by sort_order.
 * Returns empty array if Supabase is not configured.
 */
export async function getPublishedCategories(): Promise<DbCategory[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return [];
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[categories] Failed to fetch categories:", error.message);
      return [];
    }

    return (data ?? []) as DbCategory[];
  } catch (err) {
    console.error("[categories] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return [];
  }
}

/**
 * Fetch a single category by slug.
 */
export async function getCategoryBySlug(slug: string): Promise<DbCategory | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("slug", slug)
      .single();

    if (error) {
      console.error("[categories] Failed to fetch category:", error.message);
      return null;
    }

    return data as DbCategory;
  } catch (err) {
    console.error("[categories] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return null;
  }
}
