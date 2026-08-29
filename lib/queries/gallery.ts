/**
 * Server-side gallery queries for the public /galeri page.
 * Uses the anon Supabase client (RLS-enforced, no service role).
 */
import { createClient } from "@/lib/supabase/server";
import type { CategoryRow, MediaRow, DbMediaType } from "@/types/database";

// ── Constants ──

const VALID_MEDIA_TYPES = ["image", "video"] as const;
const VALID_PREFIXES = {
  image: "gallery/images/",
  video: "gallery/videos/",
  poster: "posters/",
} as const;
const BUCKET_NAME = "royal-media";

// ── Types ──

/** Safe media item sent to the client — no checksum, file_size, etc. */
export interface GalleryMediaItem {
  id: string;
  type: DbMediaType;
  title: string;
  alt_text: string | null;
  description: string | null;
  width: number | null;
  height: number | null;
  sort_order: number;
  featured: boolean;
  created_at: string;
  /** Validated & constructed Supabase Storage public URL */
  src: string;
  /** Validated poster URL for video items (null for images) */
  posterSrc: string | null;
  /** Category IDs this media belongs to */
  category_ids: string[];
  /** Category names for card display */
  category_names: string[];
  /** Linked published project info, if available */
  project: { slug: string; title: string } | null;
}

export interface GalleryQueryResult {
  items: GalleryMediaItem[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
  availableCategories: Pick<CategoryRow, "id" | "slug" | "name" | "sort_order">[];
  error: string | null;
}

interface GalleryQueryParams {
  page: number;
  pageSize: number;
  categorySlug: string | null;
  mediaType: DbMediaType | null;
}

// ── Helpers ──

/**
 * Construct a Supabase Storage public URL from a validated storage_path.
 * Returns null if the URL env var is missing/invalid.
 */
function buildStorageUrl(storagePath: string): string | null {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    return `${parsed.origin}/storage/v1/object/public/${BUCKET_NAME}/${storagePath}`;
  } catch {
    return null;
  }
}

/** Validate a storage_path has the expected prefix for its type. */
function isValidStoragePath(
  path: string | null,
  expectedPrefix: string
): path is string {
  if (!path || typeof path !== "string") return false;
  return path.startsWith(expectedPrefix) && path.length > expectedPrefix.length;
}

// ── Main query ──

export async function fetchGalleryPage(
  params: GalleryQueryParams
): Promise<GalleryQueryResult> {
  const { page, pageSize, categorySlug, mediaType } = params;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  try {
    const supabase = await createClient();

    // 1. Resolve category filter to ID if slug provided
    let categoryId: string | null = null;
    if (categorySlug) {
      const { data: catRow } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", categorySlug)
        .maybeSingle();
      if (!catRow) {
        // Invalid slug — ignore filter, treat as "all"
        // Fall through with categoryId = null
      } else {
        categoryId = catRow.id;
      }
    }

    // 2. Build media query with filters
    // When filtering by category, we need to join through media_categories.
    // To avoid duplicates from multi-category media, we use a two-step approach:
    //   Step A: Get distinct media IDs matching the category filter
    //   Step B: Fetch those media records with pagination

    let mediaIds: string[] | null = null;
    let totalCount = 0;

    if (categoryId) {
      // Step A: Get all media IDs in this category with published status
      // We need to query media_categories joined with media to check status
      const categoryMediaQuery = supabase
        .from("media_categories")
        .select("media_id, media!inner(id, status, type)")
        .eq("category_id", categoryId)
        .eq("media.status", "published");

      // Apply media type filter if specified
      if (mediaType) {
        categoryMediaQuery.eq("media.type", mediaType);
      }

      const { data: catMedia, error: catError } = await categoryMediaQuery;
      if (catError) {
        return createErrorResult(page, "Galeri yüklenirken bir sorun oluştu.");
      }

      // Extract unique media IDs
      const uniqueIds = [...new Set((catMedia || []).map((r) => r.media_id))];
      totalCount = uniqueIds.length;

      if (totalCount === 0) {
        const categories = await fetchAvailableCategories();
        return {
          items: [],
          totalCount: 0,
          currentPage: page,
          totalPages: 0,
          availableCategories: categories,
          error: null,
        };
      }

      // Paginate the IDs
      mediaIds = uniqueIds; // We'll use .in() with range
    }

    // 3. Fetch media records
    let mediaQuery = supabase
      .from("media")
      .select("*", { count: "exact" })
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .order("id", { ascending: true });

    if (mediaType) {
      mediaQuery = mediaQuery.eq("type", mediaType);
    }

    if (mediaIds !== null) {
      // Category-filtered: use .in() for the matched IDs
      mediaQuery = mediaQuery.in("id", mediaIds);
    }

    mediaQuery = mediaQuery.range(from, to);

    const { data: mediaRows, count, error: mediaError } = await mediaQuery;
    if (mediaError) {
      return createErrorResult(page, "Galeri yüklenirken bir sorun oluştu.");
    }

    if (!categoryId) {
      totalCount = count ?? 0;
    }

    // 4. Fetch category relations for these media items
    const ids = (mediaRows || []).map((m) => m.id);
    const mediaCategoryMap: Record<string, { id: string; name: string }[]> = {};

    if (ids.length > 0) {
      const { data: mcRows } = await supabase
        .from("media_categories")
        .select("media_id, categories(id, name)")
        .in("media_id", ids);

      if (mcRows) {
        for (const row of mcRows) {
          const mid = row.media_id;
          if (!mediaCategoryMap[mid]) mediaCategoryMap[mid] = [];
          const cat = row.categories as unknown as { id: string; name: string } | null;
          if (cat) {
            // Avoid duplicate categories per media
            if (!mediaCategoryMap[mid].some((c) => c.id === cat.id)) {
              mediaCategoryMap[mid].push({ id: cat.id, name: cat.name });
            }
          }
        }
      }
    }

    // 5. Fetch linked published projects for these media items
    const projectIds = [...new Set(
      (mediaRows || [])
        .map((m) => m.project_id)
        .filter((pid): pid is string => pid !== null)
    )];

    const projectMap: Record<string, { slug: string; title: string }> = {};
    if (projectIds.length > 0) {
      const { data: projectRows } = await supabase
        .from("projects")
        .select("id, slug, title, status")
        .in("id", projectIds)
        .eq("status", "published");

      if (projectRows) {
        for (const p of projectRows) {
          if (p.slug) {
            projectMap[p.id] = { slug: p.slug, title: p.title };
          }
        }
      }
    }

    // 6. Transform and validate storage paths
    const items: GalleryMediaItem[] = [];
    for (const row of mediaRows || []) {
      const r = row as MediaRow;
      const expectedPrefix = VALID_PREFIXES[r.type];

      // Validate storage_path
      if (!isValidStoragePath(r.storage_path, expectedPrefix)) {
        // Skip items with invalid storage paths (graceful fallback)
        continue;
      }

      const src = buildStorageUrl(r.storage_path);
      if (!src) continue; // Can't construct URL — skip

      // Validate poster for videos
      let posterSrc: string | null = null;
      if (r.type === "video" && isValidStoragePath(r.poster_path, VALID_PREFIXES.poster)) {
        posterSrc = buildStorageUrl(r.poster_path!);
      }

      const cats = mediaCategoryMap[r.id] || [];
      const project = r.project_id ? (projectMap[r.project_id] || null) : null;

      items.push({
        id: r.id,
        type: r.type,
        title: r.title,
        alt_text: r.alt_text,
        description: r.description,
        width: r.width,
        height: r.height,
        sort_order: r.sort_order,
        featured: r.featured,
        created_at: r.created_at,
        src,
        posterSrc,
        category_ids: cats.map((c) => c.id),
        category_names: cats.map((c) => c.name),
        project,
      });
    }

    // 7. Fetch available categories (with at least one published media)
    const availableCategories = await fetchAvailableCategories();

    const totalPages = Math.ceil(totalCount / pageSize);

    return {
      items,
      totalCount,
      currentPage: page,
      totalPages,
      availableCategories,
      error: null,
    };
  } catch {
    return createErrorResult(page, "Galeri yüklenirken bir sorun oluştu.");
  }
}

/** Fetch categories that have at least one published media item. */
async function fetchAvailableCategories(): Promise<
  Pick<CategoryRow, "id" | "slug" | "name" | "sort_order">[]
> {
  try {
    const supabase = await createClient();

    // Get all category IDs that have at least one published media
    const { data: mcRows } = await supabase
      .from("media_categories")
      .select("category_id, media!inner(status)")
      .eq("media.status", "published");

    if (!mcRows || mcRows.length === 0) return [];

    const activeCategoryIds = [...new Set(mcRows.map((r) => r.category_id))];

    const { data: categories } = await supabase
      .from("categories")
      .select("id, slug, name, sort_order")
      .in("id", activeCategoryIds)
      .order("sort_order", { ascending: true });

    return categories || [];
  } catch {
    return [];
  }
}

function createErrorResult(page: number, message: string): GalleryQueryResult {
  return {
    items: [],
    totalCount: 0,
    currentPage: page,
    totalPages: 0,
    availableCategories: [],
    error: message,
  };
}

/** Validate media type param */
export function parseMediaType(raw: string | undefined | null): DbMediaType | null {
  if (!raw || raw === "all") return null;
  if (VALID_MEDIA_TYPES.includes(raw as DbMediaType)) return raw as DbMediaType;
  return null; // Invalid → treat as "all"
}

/** Validate and clamp page param */
export function parsePage(raw: string | undefined | null): number {
  if (!raw) return 1;
  const n = parseInt(raw, 10);
  if (isNaN(n) || n < 1 || !Number.isInteger(Number(raw))) return 1;
  return n;
}
