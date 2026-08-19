import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, Phone, MessageCircle, MapPin, Tag, Check, Star } from "lucide-react";
import { MEDIA_CATEGORIES } from "@/data/media-categories";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import ProjectCard from "@/components/ui/ProjectCard";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";
import { companyContact } from "@/data/contact";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return { title: "Proje Bulunamadı" };
  }

  const url = `${siteConfig.siteUrl}/projeler/${project.slug}`;

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      url: url,
      images: [
        {
          url: project.coverImage,
          width: 1200,
          height: 630,
          alt: project.imageAlt,
        },
      ],
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  // Find the actual services from data/services.ts based on serviceSlugs
  const projectServices = services.filter((s) => project.serviceSlugs.includes(s.slug));

  // Find other projects for "Diğer Projeler" section
  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "name": project.title,
        "description": project.description,
        "image": `${siteConfig.siteUrl}${project.coverImage}`,
        "creator": {
          "@type": "LocalBusiness",
          "name": "Royal Peyzaj",
        },
        "spatialCoverage": {
          "@type": "Place",
          "name": project.locationInfo.city
        },
        "about": projectServices.map(s => s.title)
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Ana Sayfa",
            "item": siteConfig.siteUrl
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Projeler",
            "item": `${siteConfig.siteUrl}/projeler`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": project.title,
            "item": `${siteConfig.siteUrl}/projeler/${project.slug}`
          }
        ]
      }
    ]
  };

  if (project.videos && project.videos.length > 0) {
    project.videos.forEach((video) => {
      (jsonLd["@graph"] as Record<string, unknown>[]).push({
        "@type": "VideoObject",
        "name": video.title,
        "description": video.description || project.title,
        "thumbnailUrl": `${siteConfig.siteUrl}${video.poster}`,
        "contentUrl": `${siteConfig.siteUrl}${video.src}`,
        "isFamilyFriendly": true,
        ...(video.duration ? { "duration": `PT${Math.round(video.duration)}S` } : {})
      });
    });
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section (70-80svh) */}
      <section className="relative flex min-h-[75svh] flex-col justify-end overflow-hidden bg-[#0a1a10] pb-12 pt-32 md:pb-16 lg:pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src={project.coverImage}
            alt={project.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a10] via-[#0a1a10]/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center space-x-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Ana Sayfa
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link href="/projeler" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Projeler
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <span className="text-white" aria-current="page">{project.title}</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {project.isRepresentative && (
                <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
                  Temsilî Proje Sunumu
                </span>
              )}
            </div>

            <h1 className="mb-6 font-serif text-3xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/80 md:text-base">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
                {project.location}
              </span>
              <span className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-sage" aria-hidden="true" />
                {project.projectType}
              </span>
            </div>
            
            {/* Quick list of services */}
            <div className="mt-8 flex flex-wrap gap-2">
              {projectServices.map((service) => (
                <span key={service.slug} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 backdrop-blur-sm">
                  {service.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Representative Note */}
      {project.isRepresentative && (
        <section className="bg-stone-50 py-6 border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <p className="text-sm text-stone-600 max-w-4xl italic">
              Bu sayfadaki görseller ve proje bilgileri, Royal Peyzaj&apos;ın hizmet yaklaşımını göstermek amacıyla hazırlanmış temsilî bir sunumdur. Gerçek proje fotoğrafları eklendiğinde güncellenecektir.
            </p>
          </div>
        </section>
      )}

      {/* Approach & Scope */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="mb-6 font-serif text-2xl font-semibold text-stone-900 md:text-3xl">
                Proje Yaklaşımı
              </h2>
              <p className="max-w-[70ch] text-base leading-relaxed text-stone-600">
                {project.description}
              </p>
            </div>

            <div className="rounded-sm border border-stone-100 bg-stone-50 p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-serif text-xl font-semibold text-stone-900">
                Proje Kapsamı
              </h3>
              <ul className="space-y-4">
                {project.scope.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest" aria-hidden="true" />
                    <span className="text-sm text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Öne Çıkanlar"
            title="Temel Yaklaşımlar"
            description="Projede önceliklendirilen ve tasarıma yön veren ana unsurlar."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {project.highlights.map((highlight, index) => (
              <div key={index} className="flex flex-col rounded-sm bg-white p-6 shadow-sm ring-1 ring-stone-100">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded bg-forest/10">
                  <Star className="h-5 w-5 text-forest" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">
                  {highlight.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {highlight.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery.length > 0 && (
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-stone-900 md:text-3xl">
                  Proje Görselleri
                </h2>
              </div>
              {project.isRepresentative && (
                <span className="text-xs uppercase tracking-wider text-stone-400">
                  Temsilî Görseller
                </span>
              )}
            </div>

            <div className={`grid gap-4 ${project.gallery.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
              {project.gallery.map((img, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <div 
                    className={`relative overflow-hidden rounded-sm bg-stone-100 ${project.gallery.length === 1 ? 'aspect-[16/9] w-full max-w-5xl mx-auto' : 'aspect-[4/3] w-full'}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  {img.categories && img.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {img.categories.map((catSlug) => {
                        const catName = MEDIA_CATEGORIES.find(c => c.slug === catSlug)?.name;
                        return catName ? (
                          <Link 
                            key={catSlug} 
                            href={`/projeler/kategori/${catSlug}`}
                            className="rounded-sm bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200 transition-colors"
                          >
                            {catName}
                          </Link>
                        ) : null;
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Videos */}
      {project.videos && project.videos.length > 0 && (
        <section className="bg-stone-50 py-16 md:py-24 border-t border-stone-200">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <SectionHeader
              eyebrow="SAHADAN VİDEOLAR"
              title={
                project.slug.includes("havuz")
                  ? "Havuz ve Çevre Düzenlemesini Videoyla İnceleyin"
                  : "Villa Bahçesinden Uygulama Görüntüleri"
              }
              description="Projemizden gerçek saha içi uygulama ve tamamlanma görüntüleri."
            />
            <div className={`mt-12 grid gap-8 ${project.videos.length === 1 ? 'grid-cols-1 max-w-4xl mx-auto' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
              {project.videos.map((video, index) => (
                <div key={index} className="flex flex-col overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-stone-100">
                  <div className="relative aspect-[9/16] w-full max-w-sm mx-auto bg-stone-900 rounded-sm sm:aspect-video sm:max-w-none">
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={video.poster}
                      className="h-full w-full object-contain"
                      aria-label={video.title}
                    >
                      <source src={video.src} type="video/mp4" />
                      Tarayıcınız video etiketini desteklemiyor.
                    </video>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">{video.title}</h3>
                    {video.description && (
                      <p className="text-sm text-stone-600 mb-4">{video.description}</p>
                    )}
                    {video.categories && video.categories.length > 0 && (
                      <div className="mt-auto pt-4 flex flex-wrap gap-1.5">
                        {video.categories.map((catSlug) => {
                          const catName = MEDIA_CATEGORIES.find(c => c.slug === catSlug)?.name;
                          return catName ? (
                            <Link 
                              key={catSlug} 
                              href={`/projeler/kategori/${catSlug}`}
                              className="rounded-sm bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-200 transition-colors"
                            >
                              {catName}
                            </Link>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            align="left"
            title="İlgili Hizmetler"
            description="Bu projede uygulanan temel peyzaj hizmetleri."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projectServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            align="left"
            title="Diğer Proje Sunumları"
            description="Farklı ihtiyaçlara yönelik diğer tasarım ve uygulama yaklaşımlarımız."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((otherProject) => (
              <ProjectCard key={otherProject.id} project={otherProject} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Benzer Bir Alan İçin Bilgi Alın
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Alanınızın ihtiyaçlarını değerlendirmek ve uygulanabilir seçenekleri konuşmak için bize ulaşın.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`tel:${companyContact.phoneE164}`}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded bg-white px-8 py-3 text-sm font-semibold text-forest transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {companyContact.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded border-2 border-white/30 bg-transparent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp&apos;tan Yazın
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
