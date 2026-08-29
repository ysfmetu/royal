/**
 * Database types matching the Supabase schema.
 * These mirror the SQL migration tables and enums.
 */

// -- Enums --

export type ContentStatus = "draft" | "published" | "archived";
export type DbMediaType = "image" | "video";

// -- Row types --

export interface AdminUserRow {
  user_id: string;
  created_at: string;
}

export interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  district: string | null;
  status: ContentStatus;
  sort_order: number;
  featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectCategoryRow {
  project_id: string;
  category_id: string;
}

export interface MediaRow {
  id: string;
  type: DbMediaType;
  storage_path: string;
  public_url: string;
  title: string;
  alt_text: string | null;
  description: string | null;
  project_id: string | null;
  status: ContentStatus;
  featured: boolean;
  sort_order: number;
  mime_type: string | null;
  file_size: number | null;
  width: number | null;
  height: number | null;
  duration_seconds: number | null;
  poster_path: string | null;
  checksum: string | null;
  created_at: string;
  updated_at: string;
}

export interface MediaCategoryRow {
  media_id: string;
  category_id: string;
}

// -- Insert types (omit auto-generated fields) --

export type CategoryInsert = Omit<CategoryRow, "id" | "created_at" | "updated_at"> & {
  id?: string;
};

export type ProjectInsert = Omit<ProjectRow, "id" | "created_at" | "updated_at"> & {
  id?: string;
  status?: ContentStatus;
  sort_order?: number;
  featured?: boolean;
};

export type MediaInsert = Omit<MediaRow, "id" | "created_at" | "updated_at"> & {
  id?: string;
  status?: ContentStatus;
  featured?: boolean;
  sort_order?: number;
};

// -- Update types (all fields optional except id) --

export type CategoryUpdate = Partial<Omit<CategoryRow, "id" | "created_at" | "updated_at">>;
export type ProjectUpdate = Partial<Omit<ProjectRow, "id" | "created_at" | "updated_at">>;
export type MediaUpdate = Partial<Omit<MediaRow, "id" | "created_at" | "updated_at">>;
