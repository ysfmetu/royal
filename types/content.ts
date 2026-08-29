/**
 * Application-level content types.
 * Uses "Db" prefix to avoid collision with existing data/projects.ts types.
 */

import type {
  CategoryRow,
  ProjectRow,
  MediaRow,
  ContentStatus,
  DbMediaType,
} from "./database";

// Re-export enums for convenience
export type { ContentStatus, DbMediaType };

// -- Core domain types (aliases for clarity) --

export type DbCategory = CategoryRow;

export type DbProject = ProjectRow;

export type DbMedia = MediaRow;

// -- Joined / enriched types --

export interface DbProjectWithCategories extends DbProject {
  categories: DbCategory[];
}

export interface DbMediaWithCategories extends DbMedia {
  categories: DbCategory[];
}

// -- Lightweight list types for index pages --

export interface DbProjectListItem {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  district: string | null;
  featured: boolean;
  categories: Pick<DbCategory, "slug" | "name">[];
}

export interface DbMediaListItem {
  id: string;
  type: DbMediaType;
  public_url: string;
  title: string;
  alt_text: string | null;
  featured: boolean;
  poster_path: string | null;
  categories: Pick<DbCategory, "slug" | "name">[];
}
