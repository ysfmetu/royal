"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function GalleryError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Gallery Error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center bg-stone-50 p-4 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
        <AlertCircle className="h-10 w-10 text-red-600" aria-hidden="true" />
      </div>
      <h2 className="mb-4 font-serif text-2xl font-bold text-stone-900 md:text-3xl">
        Galeri Yüklenirken Hata Oluştu
      </h2>
      <p className="mb-8 max-w-md text-stone-600">
        İçerikleri getirirken teknik bir sorunla karşılaştık. Lütfen sayfayı
        yenilemeyi deneyin veya daha sonra tekrar ziyaret edin.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded bg-forest px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          Tekrar Dene
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded bg-white px-6 py-2.5 text-sm font-semibold text-stone-700 shadow-sm ring-1 ring-stone-200 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </main>
  );
}
