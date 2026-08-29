"use client";

import { useState } from "react";
import type { GalleryQueryResult } from "@/lib/queries/gallery";
import GalleryFilters from "@/components/gallery/GalleryFilters";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryModal from "@/components/gallery/GalleryModal";
import GalleryEmptyState from "@/components/gallery/GalleryEmptyState";
import GalleryPagination from "@/components/gallery/GalleryPagination";

interface GaleriClientProps {
  data: GalleryQueryResult;
  activeCategory: string | null;
  activeType: string | null;
}

export default function GaleriClient({
  data,
  activeCategory,
  activeType,
}: GaleriClientProps) {
  const [modalOpenIndex, setModalOpenIndex] = useState<number | null>(null);

  const { items, availableCategories, currentPage, totalPages } = data;
  const hasItems = items.length > 0;

  return (
    <>
      <GalleryFilters
        categories={availableCategories}
        activeCategory={activeCategory}
        activeType={activeType}
      />

      {hasItems ? (
        <>
          <GalleryGrid items={items} onOpenModal={setModalOpenIndex} />
          <GalleryPagination
            currentPage={currentPage}
            totalPages={totalPages}
            activeCategory={activeCategory}
            activeType={activeType}
          />
        </>
      ) : (
        <GalleryEmptyState />
      )}

      {modalOpenIndex !== null && (
        <GalleryModal
          items={items}
          activeIndex={modalOpenIndex}
          onClose={() => setModalOpenIndex(null)}
          onNavigate={setModalOpenIndex}
        />
      )}
    </>
  );
}
