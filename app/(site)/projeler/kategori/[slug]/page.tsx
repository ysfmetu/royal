import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, MessageCircle } from "lucide-react";
import { MEDIA_CATEGORIES } from "@/data/media-categories";
import { projects } from "@/data/projects";
import { generatedMediaIndex } from "@/data/generated/media-index";

const PHONE_DISPLAY = "0532 489 56 99";
const PHONE_HREF = "tel:+905324895699";
const WHATSAPP_HREF = "https://wa.me/905324895699";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return MEDIA_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = MEDIA_CATEGORIES.find((c) => c.slug === params.slug);

  if (!category) {
    return {};
  }

  return {
    title: `${category.name} Uygulamaları | Royal Peyzaj Ankara`,
    description: category.description,
    alternates: {
      canonical: `/projeler/kategori/${category.slug}`,
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const category = MEDIA_CATEGORIES.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryMedia = generatedMediaIndex
    .filter(m => m.categories.includes(category.slug))
    .sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));

  const hasContent = categoryMedia.length > 0;

  const images = categoryMedia.filter(m => m.type === 'image');
  const videos = categoryMedia.filter(m => m.type === 'video');

  const getProjectName = (slug?: string) => {
    if (!slug) return null;
    return projects.find(p => p.slug === slug)?.title.split(' | ')[0] || null;
  };

  // JSON-LD logic
  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: `${process.env.NEXT_PUBLIC_SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Uygulamalar",
        item: `${process.env.NEXT_PUBLIC_SITE_URL}/uygulamalar`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${process.env.NEXT_PUBLIC_SITE_URL}/projeler/kategori/${category.slug}`,
      },
    ],
  };

  const collectionPage = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} Uygulamaları`,
    description: category.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/projeler/kategori/${category.slug}`,
  };

  return (
    <main className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPage) }}
      />

      <section className="bg-stone-50 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-stone-500">
              <li>
                <Link href="/" className="hover:text-forest transition-colors">Ana Sayfa</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link href="/uygulamalar" className="hover:text-forest transition-colors">Uygulamalar</Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <span className="text-stone-900 font-medium" aria-current="page">{category.name}</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <h1 className="mb-4 font-serif text-3xl font-bold text-stone-900 md:text-4xl lg:text-5xl">
              {category.name} Uygulamaları
            </h1>
            <p className="text-lg text-stone-600">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      <section className="flex-1 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {!hasContent ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-sm border border-dashed border-stone-200 bg-stone-50 p-8 text-center">
              <p className="text-lg font-medium text-stone-900">Bu kategoriye ait saha içerikleri yakında eklenecektir.</p>
              <Link href="/uygulamalar" className="mt-4 text-forest font-medium hover:underline">
                Tüm uygulamalara geri dön
              </Link>
            </div>
          ) : (
            <div className="space-y-16">
              
              {/* Photos Gallery */}
              {images.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-8 border-b pb-2 border-stone-100">Fotoğraf Galerisi</h2>
                  <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {images.map((img) => (
                      <div key={img.id} className="group relative flex flex-col rounded-sm overflow-hidden bg-stone-50 border border-stone-100">
                        <div className="relative aspect-[4/3] w-full bg-stone-200 overflow-hidden">
                          <Image
                            src={img.src}
                            alt={img.alt || img.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 flex flex-col flex-1">
                          <h3 className="font-medium text-stone-900 text-sm mb-1">{img.title}</h3>
                          {img.description && <p className="text-stone-600 text-xs mb-3">{img.description}</p>}
                          {img.projectSlug && getProjectName(img.projectSlug) && (
                            <Link href={`/projeler/${img.projectSlug}`} className="mt-auto inline-flex items-center text-xs font-semibold text-forest hover:underline">
                              {getProjectName(img.projectSlug)} Projesi <ChevronRight className="w-3 h-3 ml-1" />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Videos Gallery */}
              {videos.length > 0 && (
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-8 border-b pb-2 border-stone-100">Saha Videoları</h2>
                  <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {videos.map((video) => (
                      <div key={video.id} className="flex flex-col overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-stone-100">
                        <div className="relative aspect-[9/16] w-full bg-stone-900 sm:aspect-video">
                          <video
                            controls
                            playsInline
                            preload="none"
                            poster={video.poster}
                            className="h-full w-full object-contain"
                          >
                            <source src={video.src} type="video/mp4" />
                          </video>
                        </div>
                        <div className="p-4 flex flex-col flex-1">
                          <h3 className="font-serif text-base font-semibold text-stone-900 mb-2">{video.title}</h3>
                          {video.description && <p className="text-sm text-stone-600 mb-4">{video.description}</p>}
                          {video.projectSlug && getProjectName(video.projectSlug) && (
                            <Link href={`/projeler/${video.projectSlug}`} className="mt-auto inline-flex items-center text-xs font-semibold text-forest hover:underline">
                              {getProjectName(video.projectSlug)} Projesi <ChevronRight className="w-3 h-3 ml-1" />
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-forest py-16 md:py-24 mt-auto">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Projenizi Birlikte Hayata Geçirelim
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Royal Peyzaj uzmanlığıyla hayalinizdeki alanı tasarlamak için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={PHONE_HREF} className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded bg-white px-8 py-3 text-sm font-semibold text-forest transition-colors hover:bg-stone-100 sm:w-auto">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded border-2 border-white/30 bg-transparent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp&apos;tan Yazın
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
