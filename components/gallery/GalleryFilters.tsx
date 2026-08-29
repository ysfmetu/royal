"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface CategoryOption {
  id: string;
  slug: string;
  name: string;
}

interface GalleryFiltersProps {
  categories: CategoryOption[];
  activeCategory: string | null;
  activeType: string | null;
  basePath?: string;
}

/**
 * URL-based filter chips for category and media type.
 * Each filter generates a real link so that browser back/forward,
 * direct URL access, and page refresh all work.
 */
export default function GalleryFilters({
  categories,
  activeCategory,
  activeType,
  basePath = "/galeri",
}: GalleryFiltersProps) {
  /** Build a URL preserving other params, resetting page to 1 */
  function buildUrl(params: { kategori?: string | null; tur?: string | null }) {
    const sp = new URLSearchParams();
    const kat = params.kategori !== undefined ? params.kategori : activeCategory;
    const t = params.tur !== undefined ? params.tur : activeType;
    if (kat) sp.set("kategori", kat);
    if (t && t !== "all") sp.set("tur", t);
    // Always reset page on filter change
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  return (
    <div className="mb-8 space-y-4">
      {/* Category filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide" role="group" aria-label="Kategori filtreleri">
        <Link
          href={buildUrl({ kategori: null })}
          scroll={false}
          className={cn(
            "inline-flex shrink-0 items-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap",
            !activeCategory
              ? "bg-forest text-white shadow-sm"
              : "bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800"
          )}
          aria-current={!activeCategory ? "true" : undefined}
        >
          Tümü
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={buildUrl({ kategori: cat.slug })}
            scroll={false}
            className={cn(
              "inline-flex shrink-0 items-center rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap",
              activeCategory === cat.slug
                ? "bg-forest text-white shadow-sm"
                : "bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800"
            )}
            aria-current={activeCategory === cat.slug ? "true" : undefined}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Media type filters */}
      <div className="flex items-center gap-2" role="group" aria-label="Medya türü filtreleri">
        {[
          { value: "all", label: "Tümü" },
          { value: "image", label: "Fotoğraf" },
          { value: "video", label: "Video" },
        ].map(({ value, label }) => {
          const isActive = value === "all" ? !activeType : activeType === value;
          return (
            <Link
              key={value}
              href={buildUrl({ tur: value === "all" ? null : value })}
              scroll={false}
              className={cn(
                "inline-flex items-center rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200",
                isActive
                  ? "bg-sage text-white shadow-sm"
                  : "bg-stone-50 text-stone-500 ring-1 ring-stone-200 hover:bg-stone-100 hover:text-stone-700"
              )}
              aria-current={isActive ? "true" : undefined}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
