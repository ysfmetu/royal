"use client";

import Link from "next/link";
import { Camera } from "lucide-react";

/**
 * Empty state shown when no media matches the filters or when gallery is completely empty.
 */
export default function GalleryEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-stone-100">
        <Camera className="h-10 w-10 text-stone-400" aria-hidden="true" />
      </div>
      <h3 className="mb-2 font-serif text-2xl font-bold text-stone-900">
        İçerik Bulunamadı
      </h3>
      <p className="mb-8 max-w-md text-stone-600">
        Seçili filtrelerde henüz yayınlanmış bir içerik bulunmuyor. Lütfen
        farklı bir kategori veya medya türü seçerek tekrar deneyin.
      </p>
      <Link
        href="/galeri"
        scroll={false}
        className="inline-flex items-center justify-center rounded bg-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
      >
        Filtreleri Temizle
      </Link>
    </div>
  );
}
