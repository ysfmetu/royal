"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { GalleryMediaItem } from "@/lib/queries/gallery";

interface GalleryCardProps {
  item: GalleryMediaItem;
  index: number;
  onClick: () => void;
}

/**
 * A single gallery item card. Uses native <button> for accessibility.
 * Shows image or video poster with title and category badges overlay.
 */
export default function GalleryCard({ item, index, onClick }: GalleryCardProps) {
  // Staggered entrance animation delay
  const delay = Math.min(index * 50, 400);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative block w-full overflow-hidden rounded-lg bg-stone-200 text-left shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 animate-fade-in-up"
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "backwards",
      }}
      aria-label={`${item.title || "Medya"} — ${item.type === "video" ? "video" : "fotoğraf"} açmak için tıklayın`}
    >
      {/* Media */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.type === "image" ? (
          <Image
            src={item.src}
            alt={item.alt_text || item.title || "Galeri fotoğrafı"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            {item.posterSrc ? (
              <Image
                src={item.posterSrc}
                alt={item.alt_text || item.title || "Video poster"}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-stone-300">
                <Play className="h-12 w-12 text-stone-400" aria-hidden="true" />
              </div>
            )}
            {/* Play icon overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 text-forest" aria-hidden="true" />
              </div>
            </div>
          </>
        )}

        {/* Bottom gradient overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 pt-12">
          {/* Category badges */}
          {item.category_names.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {item.category_names.slice(0, 3).map((name) => (
                <span
                  key={name}
                  className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm"
                >
                  {name}
                </span>
              ))}
            </div>
          )}
          {/* Title */}
          {item.title && (
            <h3 className="text-sm font-semibold text-white line-clamp-1">
              {item.title}
            </h3>
          )}
        </div>

        {/* Featured badge */}
        {item.featured && (
          <div className="absolute left-3 top-3">
            <span className="rounded bg-bronze/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm backdrop-blur-sm">
              Öne Çıkan
            </span>
          </div>
        )}
      </div>
    </button>
  );
}
