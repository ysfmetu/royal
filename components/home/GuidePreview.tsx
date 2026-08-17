import Image from "next/image";
import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { articles } from "@/data/articles";

export default function GuidePreview() {
  // Show first 3 articles
  const previewArticles = articles.slice(0, 3);

  return (
    <section className="bg-stone-50 py-16 md:py-24 border-t border-stone-200">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-12 md:flex md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Peyzaj Rehberi"
            title="Bahçeniz İçin Faydalı Bilgiler"
            description="Ankara iklimine uygun bahçe planlaması, çim uygulamaları ve bakım ipuçları."
            className="mb-0"
          />
          <Link
            href="/peyzaj-rehberi"
            className="mt-6 inline-flex items-center text-sm font-semibold text-forest underline hover:text-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest md:mt-0"
          >
            Tüm Rehberleri Gör
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {previewArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/peyzaj-rehberi/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-stone-100 transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={article.thumbnailImage}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2 text-xs font-bold uppercase tracking-wider text-sage">
                  {article.category}
                </span>
                <h3 className="mb-3 font-serif text-xl font-semibold leading-snug text-stone-900 group-hover:text-forest transition-colors">
                  {article.title}
                </h3>
                <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
                  <div className="flex items-center text-xs font-medium text-stone-500">
                    <Clock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    {article.readingTime} dk okuma
                  </div>
                  <span className="inline-flex items-center text-sm font-semibold text-forest">
                    Oku <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
