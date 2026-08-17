"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, ChevronRight } from "lucide-react";
import { Article, ArticleCategory, articles } from "@/data/articles";
import { cn } from "@/lib/utils";

const CATEGORIES: ("Tümü" | ArticleCategory)[] = [
  "Tümü",
  "Bahçe Planlama",
  "Çim ve Toprak",
  "Sulama",
  "Bahçe Bakımı",
  "Peyzaj Bütçesi"
];

function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  if (featured) {
    return (
      <Link 
        href={`/peyzaj-rehberi/${article.slug}`}
        className="group flex flex-col md:flex-row overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-stone-100 transition-all hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
      >
        <div className="relative aspect-video w-full md:w-1/2 lg:w-3/5 overflow-hidden">
          <Image
            src={article.thumbnailImage}
            alt={article.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center p-6 md:w-1/2 md:p-8 lg:w-2/5 lg:p-10">
          <span className="mb-3 text-xs font-bold uppercase tracking-wider text-sage">
            {article.category}
          </span>
          <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-900 md:text-3xl lg:text-4xl">
            {article.title}
          </h2>
          <p className="mb-6 line-clamp-3 text-base text-stone-600">
            {article.excerpt}
          </p>
          <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-5">
            <div className="flex items-center text-sm font-medium text-stone-500">
              <Clock className="mr-1.5 h-4 w-4" aria-hidden="true" />
              {article.readingTime} dk okuma
            </div>
            <span className="inline-flex items-center text-sm font-semibold text-forest">
              Rehberi Oku <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link 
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
        <span className="mb-2.5 text-xs font-bold uppercase tracking-wider text-sage">
          {article.category}
        </span>
        <h3 className="mb-3 font-serif text-xl font-semibold leading-snug text-stone-900 group-hover:text-forest transition-colors">
          {article.title}
        </h3>
        <p className="mb-6 line-clamp-2 text-sm text-stone-600">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-4">
          <div className="flex items-center text-xs font-medium text-stone-500">
            <Clock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTime} dk okuma
          </div>
          <span className="inline-flex items-center text-sm font-semibold text-forest">
            Detay <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function GuideList() {
  const [activeCategory, setActiveCategory] = useState<"Tümü" | ArticleCategory>("Tümü");

  const filteredArticles = activeCategory === "Tümü" 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  const featuredArticle = activeCategory === "Tümü" ? filteredArticles[0] : null;
  const regularArticles = activeCategory === "Tümü" ? filteredArticles.slice(1) : filteredArticles;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8 lg:py-20">
      
      {/* Filters */}
      <div className="mb-12">
        <div 
          role="group" 
          aria-label="Rehber kategorileri" 
          className="flex flex-wrap gap-2 md:gap-3"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2",
                activeCategory === category
                  ? "border-forest bg-forest text-cream shadow-sm"
                  : "border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:bg-stone-50"
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="sr-only">
          {filteredArticles.length} sonuç bulundu. Seçili kategori: {activeCategory}.
        </div>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <div className="mb-10 lg:mb-16">
          <ArticleCard article={featuredArticle} featured />
        </div>
      )}

      {/* Grid */}
      {regularArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {regularArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded border border-stone-200 bg-stone-50 py-16 text-center text-stone-600">
          Bu kategoride henüz içerik bulunmuyor.
        </div>
      )}
    </div>
  );
}
