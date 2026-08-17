import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı",
  description: "Aradığınız sayfa mevcut değil.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-24 text-center">
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sage">
        404
      </p>
      <h1 className="mb-4 font-serif text-4xl font-bold text-stone-900 md:text-5xl">
        Sayfa Bulunamadı
      </h1>
      <p className="mb-8 max-w-md text-base text-stone-600">
        Aradığınız sayfa mevcut değil ya da taşınmış olabilir.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          Ana Sayfaya Dön
        </Link>
        <Link
          href="/hizmetler"
          className="rounded border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          Hizmetlerimiz
        </Link>
        <Link
          href="/iletisim"
          className="rounded border border-stone-200 px-6 py-3 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
        >
          İletişim
        </Link>
      </div>
    </div>
  );
}
