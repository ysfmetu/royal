import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ChevronRight, Phone, MessageCircle, Check, Star } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import Accordion from "@/components/ui/Accordion";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeader from "@/components/ui/SectionHeader";

const PHONE_HREF = "tel:+905324895699";
const WHATSAPP_HREF = "https://wa.me/905324895699";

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
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.imageAlt,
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
          "image": `${siteConfig.siteUrl}/images/hero-poster.jpg`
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
                {service.eyebrow}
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

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-xl lg:aspect-[4/3]">
              <Image
                src={service.heroImage}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Description & Included Services */}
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
            </div>

            <div className="rounded-sm border border-stone-100 bg-stone-50 p-6 shadow-sm md:p-8">
              <h3 className="mb-6 font-serif text-xl font-semibold text-stone-900">
                Hizmet Kapsamı
              </h3>
              <ul className="space-y-4">
                {service.includedServices.map((item, index) => (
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

      {/* Benefits */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Avantajlar"
            title={`${service.title} Kazandırdıkları`}
            description="Bu hizmetimizden yararlandığınızda elde edeceğiniz temel faydalar."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="flex flex-col rounded-sm bg-white p-6 shadow-sm ring-1 ring-stone-100">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded bg-forest/10">
                  <Star className="h-5 w-5 text-forest" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Adım Adım"
            title="Uygulama Süreci"
            description="Profesyonel ekibimizle sürecin her aşamasını şeffaf ve planlı bir şekilde yürütüyoruz."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {service.process.map((step, index) => (
              <div key={index} className="relative flex flex-col items-start">
                {/* Connector line (desktop) */}
                {index < service.process.length - 1 && (
                  <div
                    className="absolute top-6 left-16 hidden h-px w-[calc(100%-4rem)] border-t border-dashed border-stone-200 lg:block"
                    aria-hidden="true"
                  />
                )}
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-forest text-lg font-bold text-white relative z-10">
                  {index + 1}
                </div>
                <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sık Sorulan Sorular"
            title="Merak Ettikleriniz"
          />
          <div className="mt-10">
            <Accordion items={service.faq} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            align="left"
            title="İlgili Hizmetler"
            description="Bahçenizin diğer ihtiyaçları için sunduğumuz çözümleri inceleyin."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((relatedService) => (
              <ServiceCard key={relatedService.id} service={relatedService} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Bu Hizmet Hakkında Bilgi Alın
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Alanınızı ve ihtiyaçlarınızı birlikte değerlendirmek için Royal Peyzaj ile iletişime geçin.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded bg-white px-8 py-3 text-sm font-semibold text-forest transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Hemen Arayın
            </a>
            <a
              href={WHATSAPP_HREF}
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
