"use client";

import type { GalleryMediaItem } from "@/lib/queries/gallery";
import GalleryCard from "./GalleryCard";

interface GalleryGridProps {
  items: GalleryMediaItem[];
  onOpenModal: (index: number) => void;
}

/**
 * Responsive masonry-like grid of gallery cards.
 * 1 col mobile, 2 cols sm, 3 cols lg.
 */
export default function GalleryGrid({ items, onOpenModal }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
      {items.map((item, index) => (
        <GalleryCard
          key={item.id}
          item={item}
          index={index}
          onClick={() => onOpenModal(index)}
        />
      ))}
    </div>
  );
}
