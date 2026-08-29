import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, Check, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";

import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { generatedMediaIndex } from "@/data/generated/media-index";

const PHONE_HREF = "tel:+905324895699";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    return { title: "Hizmet Bulunamadı" };
  }

  const url = `${siteConfig.siteUrl}/hizmetler/${service.slug}`;

  // Find a representative image for OG data
  const categoryMedia = generatedMediaIndex.filter(m => m.categories.includes(service.slug));
  const displayMedia = categoryMedia.find(m => m.featured) || categoryMedia[0];
  const imageUrl = (displayMedia 
    ? (displayMedia.type === 'image' ? displayMedia.src : displayMedia.poster)
    : null) || `${siteConfig.siteUrl}/images/hero-poster.jpg`;

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const service = services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  // Get related media
  const categoryMedia = generatedMediaIndex.filter(m => m.categories.includes(service.slug));
  const photos = categoryMedia.filter(m => m.type === 'image');
  const videos = categoryMedia.filter(m => m.type === 'video');
  const sortedPhotos = [...photos].sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));
  
  let displayMedia = null;
  const featuredPhoto = photos.find(m => m.featured);
  if (featuredPhoto) {
    displayMedia = featuredPhoto;
  } else if (sortedPhotos.length > 0) {
    displayMedia = sortedPhotos[0];
  } else if (videos.length > 0) {
    displayMedia = videos[0];
  }

  const imageSrc = displayMedia ? (displayMedia.type === 'image' ? displayMedia.src : displayMedia.poster) : null;
  const imageAlt = displayMedia?.title || `${service.title} uygulaması`;
  const hasGallery = categoryMedia.length > 0;

  // Get 3 other services for "İlgili Hizmetler"
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@type": "LocalBusiness",
          "name": "Royal Peyzaj",
          "telephone": "+905324895699",
          "image": imageSrc ? `${siteConfig.siteUrl}${imageSrc}` : `${siteConfig.siteUrl}/images/hero-poster.jpg`
        },
        "areaServed": {
          "@type": "City",
          "name": "Ankara"
        }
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
            "name": "Hizmetler",
            "item": `${siteConfig.siteUrl}/hizmetler`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": service.title,
            "item": `${siteConfig.siteUrl}/hizmetler/${service.slug}`
          }
        ]
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="bg-forest pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex flex-wrap items-center space-x-2 text-xs text-white/70 md:text-sm">
                  <li>
                    <Link href="/" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                      Ana Sayfa
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
                  </li>
                  <li>
                    <Link href="/hizmetler" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                      Hizmetler
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3 w-3 md:h-4 md:w-4" />
                  </li>
                  <li>
                    <span className="text-white" aria-current="page">{service.title}</span>
                  </li>
                </ol>
              </nav>

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                DIŞ MEKÂN UYGULAMALARI
              </p>
              <h1 className="mb-5 font-serif text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mb-8 text-base leading-relaxed text-white/80 md:text-lg">
                {service.shortDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={PHONE_HREF}
                  className="inline-flex min-h-[48px] items-center justify-center rounded bg-sage px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
                >
                  Ücretsiz Keşif
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-xl lg:aspect-[4/3] bg-white flex flex-col justify-center items-center">
              {imageSrc ? (
                <>
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
                </>
              ) : (
                <span className="text-sm font-medium text-stone-500">
                  Bu hizmete ait saha görselleri yakında eklenecektir.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Description & Link to category */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="mb-6 font-serif text-2xl font-semibold text-stone-900 md:text-3xl">
                Hizmet Hakkında
              </h2>
              <div className="prose prose-stone max-w-none space-y-4 text-base leading-relaxed text-stone-600">
                {service.description.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              
              {hasGallery && (
                <div className="mt-8">
                  <Link
                    href={`/projeler/kategori/${service.slug}`}
                    className="inline-flex items-center gap-2 rounded border border-forest px-6 py-3 text-sm font-medium text-forest hover:bg-forest hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
                  >
                    Saha Uygulamalarını İnceleyin <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-sm border border-stone-100 bg-stone-50 p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-serif text-xl font-semibold text-stone-900">
                Avantajlar
              </h3>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-forest" aria-hidden="true" />
                    <span className="text-sm text-stone-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Adım Adım"
            title="Uygulama Süreci"
            description="Profesyonel ekibimizle sürecin her aşamasını şeffaf ve planlı bir şekilde yürütüyoruz."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <div key={index} className="relative flex flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-lg font-bold text-white shadow-sm ring-4 ring-white">
                  {index + 1}
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>
                {/* Connector line for desktop */}
                {index < service.process.length - 1 && (
                  <div className="absolute left-[3rem] top-6 hidden h-px w-[calc(100%-3rem)] bg-stone-200 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-2xl font-semibold text-stone-900 md:text-3xl">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-base text-stone-500">
              Bu hizmetimizle ilgili merak edilen bazı konular.
            </p>
          </div>
          <div className="space-y-4">
            {service.faq.map((item, index) => (
              <details key={index} className="group border-b border-stone-200 last:border-b-0">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-stone-800 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 md:text-lg">
                  <span>{item.question}</span>
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-sage transition-transform duration-300 group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="pb-5 text-sm leading-relaxed text-stone-600 md:text-base">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Keşfedin"
            title="Diğer Hizmetlerimiz"
            description="Bahçeniz ve dış mekânlarınız için sunduğumuz diğer profesyonel çözümleri inceleyin."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
