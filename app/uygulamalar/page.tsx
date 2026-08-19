import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Camera, Video, AlertCircle } from "lucide-react";
import { MEDIA_CATEGORIES } from "@/data/media-categories";
import { generatedMediaIndex } from "@/data/generated/media-index";

export const metadata: Metadata = {
  title: "Saha Uygulamaları Galerisi | Royal Peyzaj Ankara",
  description: "Royal Peyzaj'ın tamamlanan saha uygulamalarını kategorilerine göre inceleyin.",
  alternates: {
    canonical: "/uygulamalar",
  },
};

export default function UygulamalarPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <section className="bg-[#0d1f14] py-16 md:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <span className="text-white font-medium" aria-current="page">Uygulamalar</span>
              </li>
            </ol>
          </nav>
          <h1 className="mb-4 font-serif text-3xl font-bold md:text-5xl lg:text-6xl">
            Saha Uygulamaları Galerisi
          </h1>
          <p className="max-w-2xl text-lg text-white/80">
            Farklı kategorilerde tamamlamış olduğumuz saha çalışmalarımızı ve uygulama süreçlerini fotoğraflar ve videolar ile inceleyin.
          </p>
        </div>
      </section>

      <section className="flex-1 bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {MEDIA_CATEGORIES.map(category => {
              const categoryMedia = generatedMediaIndex.filter(m => m.categories.includes(category.slug));
              const photosCount = categoryMedia.filter(m => m.type === 'image').length;
              const videosCount = categoryMedia.filter(m => m.type === 'video').length;
              const hasContent = categoryMedia.length > 0;
              const featuredMedia = categoryMedia.find(m => m.featured) || categoryMedia[0];

              return (
                <div key={category.slug} className="flex flex-col bg-white rounded-sm overflow-hidden shadow-sm border border-stone-200 hover:shadow-md transition-shadow">
                  {/* Image Area */}
                  <div className="relative aspect-[4/3] bg-stone-200 flex flex-col items-center justify-center">
                    {hasContent && featuredMedia ? (
                      featuredMedia.type === 'image' ? (
                        <Image src={featuredMedia.src} fill alt={featuredMedia.title || ''} className="w-full h-full object-cover" />
                      ) : (
                        <video src={featuredMedia.src} poster={featuredMedia.poster} className="w-full h-full object-cover" muted playsInline />
                      )
                    ) : (
                      <div className="text-stone-400 flex flex-col items-center gap-2 p-6 text-center">
                        <AlertCircle className="w-8 h-8 opacity-50" />
                        <span className="text-sm font-medium">İçerik Hazırlanıyor</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-serif text-xl font-bold text-stone-900 mb-2">{category.name}</h2>
                    <p className="text-sm text-stone-600 mb-6 line-clamp-2">{category.description}</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs font-medium text-stone-500">
                        <span className="flex items-center gap-1.5"><Camera className="w-4 h-4" /> {photosCount}</span>
                        <span className="flex items-center gap-1.5"><Video className="w-4 h-4" /> {videosCount}</span>
                      </div>
                      <Link href={`/projeler/kategori/${category.slug}`} className="text-sm font-semibold text-forest hover:underline flex items-center gap-1">
                        İncele <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
