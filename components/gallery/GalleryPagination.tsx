"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryPaginationProps {
  currentPage: number;
  totalPages: number;
  activeCategory: string | null;
  activeType: string | null;
  basePath?: string;
}

export default function GalleryPagination({
  currentPage,
  totalPages,
  activeCategory,
  activeType,
  basePath = "/galeri",
}: GalleryPaginationProps) {
  if (totalPages <= 1) return null;

  function buildUrl(page: number) {
    const sp = new URLSearchParams();
    if (activeCategory) sp.set("kategori", activeCategory);
    if (activeType && activeType !== "all") sp.set("tur", activeType);
    if (page > 1) sp.set("page", page.toString());
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div className="mt-12 flex items-center justify-center gap-4">
      {hasPrev ? (
        <Link
          href={buildUrl(currentPage - 1)}
          scroll={true}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm ring-1 ring-stone-200 transition-colors hover:bg-stone-50 hover:text-forest"
          aria-label="Önceki sayfa"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
      ) : (
        <div className="h-10 w-10 opacity-50" aria-hidden="true" />
      )}

      <div className="text-sm font-medium text-stone-600">
        Sayfa <span className="font-bold text-stone-900">{currentPage}</span> / {totalPages}
      </div>

      {hasNext ? (
        <Link
          href={buildUrl(currentPage + 1)}
          scroll={true}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm ring-1 ring-stone-200 transition-colors hover:bg-stone-50 hover:text-forest"
          aria-label="Sonraki sayfa"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      ) : (
        <div className="h-10 w-10 opacity-50" aria-hidden="true" />
      )}
    </div>
  );
}
