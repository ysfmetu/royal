import { createClient } from "@/lib/supabase/server";
import type { DbProject, DbProjectWithCategories } from "@/types/content";

/**
 * Fetch all published projects ordered by sort_order.
 * Returns empty array if Supabase is not configured.
 */
export async function getPublishedProjects(): Promise<DbProject[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return [];
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("[projects] Failed to fetch projects:", error.message);
      return [];
    }

    return (data ?? []) as DbProject[];
  } catch (err) {
    console.error("[projects] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return [];
  }
}

/**
 * Fetch a single published project by slug, with its categories.
 * Returns null if not found or Supabase is not configured.
 */
export async function getPublishedProjectBySlug(slug: string): Promise<DbProjectWithCategories | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }

  try {
    const supabase = await createClient();

    // Fetch the project
    const { data: project, error: projectError } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (projectError || !project) {
      return null;
    }

    // Fetch associated categories
    const { data: categoryJoins } = await supabase
      .from("project_categories")
      .select("category_id, categories(*)")
      .eq("project_id", project.id);

    const categories = (categoryJoins ?? [])
      .map((join: Record<string, unknown>) => join.categories)
      .filter(Boolean);

    return {
      ...(project as DbProject),
      categories,
    } as DbProjectWithCategories;
  } catch (err) {
    console.error("[projects] Unexpected error:", err instanceof Error ? err.message : "Unknown error");
    return null;
  }
}
