import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { fetchGalleryPage, parsePage, parseMediaType } from "@/lib/queries/gallery";
import GaleriClient from "./GaleriClient";

export const metadata: Metadata = {
  title: "Peyzaj Uygulamaları Galerisi | Royal Peyzaj",
  description:
    "Royal Peyzaj’ın Ankara’da tamamladığı bahçe düzenleme, havuz, şelale, yapay kaya, dış cephe ve sert zemin uygulamalarını inceleyin.",
  alternates: {
    canonical: `${siteConfig.siteUrl}/galeri`,
  },
};

const PAGE_SIZE = 24;

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function GalleryPage({ searchParams }: PageProps) {
  // Await searchParams in Next.js 15+ (PageProps are Promises now)
  const resolvedParams = await searchParams;

  const rawPage = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;
  const rawCat = Array.isArray(resolvedParams.kategori)
    ? resolvedParams.kategori[0]
    : resolvedParams.kategori;
  const rawType = Array.isArray(resolvedParams.tur)
    ? resolvedParams.tur[0]
    : resolvedParams.tur;

  const page = parsePage(rawPage);
  const categorySlug = rawCat || null;
  const mediaType = parseMediaType(rawType);

  const data = await fetchGalleryPage({
    page,
    pageSize: PAGE_SIZE,
    categorySlug,
    mediaType,
  });

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero Section */}
      <section className="bg-[#0d1f14] pb-16 pt-28 text-white md:pb-24 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-white/70">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Ana Sayfa
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <span className="font-medium text-white" aria-current="page">
                  Galeri
                </span>
              </li>
            </ol>
          </nav>
          <h1 className="mb-4 font-serif text-3xl font-bold md:text-5xl lg:text-6xl">
            Saha Uygulamaları Galerisi
          </h1>
          <p className="max-w-2xl text-lg text-white/80">
            Farklı kategorilerde tamamlamış olduğumuz saha çalışmalarımızı ve
            uygulama süreçlerini fotoğraflar ve videolar ile inceleyin.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 bg-stone-50 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {data.error ? (
            <div className="rounded-lg bg-red-50 p-6 text-center text-red-800">
              <p>{data.error}</p>
            </div>
          ) : (
            <GaleriClient
              data={data}
              activeCategory={categorySlug}
              activeType={mediaType}
            />
          )}
        </div>
      </section>
    </main>
  );
}
