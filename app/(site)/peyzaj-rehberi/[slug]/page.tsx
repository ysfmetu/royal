import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Phone, MessageCircle } from "lucide-react";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { companyContact } from "@/data/contact";
import Accordion from "@/components/ui/Accordion";
import SectionHeader from "@/components/ui/SectionHeader";

import { siteConfig } from "@/config/site";

// Make the route fully static
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    return { title: "Bulunamadı" };
  }

  const url = `${siteConfig.siteUrl}/peyzaj-rehberi/${article.slug}`;

  return {
    title: article.seo.title,
    description: article.seo.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: article.seo.title,
      description: article.seo.description,
      url: url,
      type: "article",
      publishedTime: article.publishedAt,
      authors: ["Royal Peyzaj"],
      images: [
        {
          url: article.heroImage,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

// Reusable article card for related guides
function RelatedArticleCard({ articleSlug }: { articleSlug: string }) {
  const article = articles.find(a => a.slug === articleSlug);
  if (!article) return null;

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
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="mb-2 text-xs font-bold uppercase tracking-wider text-sage">
          {article.category}
        </span>
        <h4 className="mb-2 font-serif text-lg font-semibold leading-snug text-stone-900 group-hover:text-forest transition-colors">
          {article.title}
        </h4>
        <div className="mt-auto flex items-center justify-between border-t border-stone-100 pt-3">
          <div className="flex items-center text-xs font-medium text-stone-500">
            <Clock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTime} dk
          </div>
          <span className="text-xs font-semibold text-forest">Oku →</span>
        </div>
      </div>
    </Link>
  );
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": article.seo.title,
        "description": article.seo.description,
        "image": `${siteConfig.siteUrl}${article.heroImage}`,
        "author": {
          "@type": "Organization",
          "name": "Royal Peyzaj"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Royal Peyzaj",
          "logo": {
            "@type": "ImageObject",
            "url": `${siteConfig.siteUrl}/logo.png`
          }
        },
        "datePublished": article.publishedAt,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": `${siteConfig.siteUrl}/peyzaj-rehberi/${article.slug}`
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
            "name": "Peyzaj Rehberi",
            "item": `${siteConfig.siteUrl}/peyzaj-rehberi`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": article.title,
            "item": `${siteConfig.siteUrl}/peyzaj-rehberi/${article.slug}`
          }
        ]
      },
      ...(article.faq.length > 0 ? [{
        "@type": "FAQPage",
        "mainEntity": article.faq.map(q => ({
          "@type": "Question",
          "name": q.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": q.answer
          }
        }))
      }] : [])
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article Header */}
      <section className="bg-stone-50 pt-32 pb-12 md:pt-40 md:pb-16 border-b border-stone-200">
        <div className="mx-auto max-w-4xl px-4 md:px-6 lg:px-8 text-center">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="flex items-center space-x-2 text-sm text-stone-500 overflow-hidden text-ellipsis whitespace-nowrap">
              <li>
                <Link href="/" className="hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                  Ana Sayfa
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link href="/peyzaj-rehberi" className="hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest">
                  Peyzaj Rehberi
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li className="truncate">
                <span className="text-stone-800" aria-current="page">{article.title}</span>
              </li>
            </ol>
          </nav>

          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.15em] text-sage">
            {article.category}
          </span>
          <h1 className="mb-6 font-serif text-3xl font-bold leading-tight text-stone-900 md:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-stone-600 md:text-lg">
            {article.excerpt}
          </p>
          
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-500">
            <span className="flex items-center">
              <Clock className="mr-1.5 h-4 w-4" aria-hidden="true" />
              {article.readingTime} dk okuma
            </span>
            <span aria-hidden="true">•</span>
            <span>Yazar: Royal Peyzaj</span>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 md:px-6 lg:px-8 -mt-6 md:-mt-8">
          <div className="relative aspect-video w-full overflow-hidden rounded shadow-xl">
            <Image
              src={article.heroImage}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content & TOC */}
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
            
            {/* Table of Contents (Sidebar) */}
            <aside className="w-full lg:sticky lg:top-32 lg:w-1/3">
              <div className="rounded-sm border border-stone-100 bg-stone-50 p-6">
                <h3 className="mb-4 font-serif text-lg font-semibold text-stone-900">
                  İçindekiler
                </h3>
                <nav aria-label="İçindekiler">
                  <ul className="space-y-3 text-sm text-stone-600">
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a 
                          href={`#${section.id}`}
                          className="block hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest transition-colors"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              
              {/* Related Services in Sidebar (Desktop only) */}
              <div className="mt-8 hidden lg:block">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-stone-400">
                  İlgili Hizmetler
                </h4>
                <div className="space-y-3">
                  {article.relatedServiceSlugs.map(slug => {
                    const service = services.find(s => s.slug === slug);
                    if (!service) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/hizmetler/${slug}`}
                        className="group flex items-center justify-between rounded border border-stone-200 p-3 transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      >
                        <span className="text-sm font-medium text-stone-700 group-hover:text-forest">{service.title}</span>
                        <ChevronRight className="h-4 w-4 text-stone-400 group-hover:text-forest" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <article className="w-full lg:w-2/3">
              <div className="prose prose-stone max-w-none prose-headings:font-serif prose-headings:font-semibold prose-h2:text-2xl prose-h2:text-stone-900 prose-p:text-stone-600 prose-p:leading-relaxed prose-a:text-forest hover:prose-a:text-forest/80 prose-li:text-stone-600">
                {article.sections.map((section) => (
                  <section key={section.id} id={section.id} className="mb-10 scroll-mt-28">
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul>
                        {section.bullets.map((bullet, i) => (
                          <li key={i}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                    {section.note && (
                      <div className="not-prose my-6 rounded border-l-4 border-sage bg-sage/10 p-4 text-sm leading-relaxed text-stone-700">
                        {section.note}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Related Services in Mobile/Tablet Content Area */}
              <div className="mt-12 lg:hidden">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-stone-400">
                  İlgili Hizmetler
                </h4>
                <div className="flex flex-col gap-3">
                  {article.relatedServiceSlugs.map(slug => {
                    const service = services.find(s => s.slug === slug);
                    if (!service) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/hizmetler/${slug}`}
                        className="group flex items-center justify-between rounded border border-stone-200 p-4 transition-colors hover:border-forest hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      >
                        <span className="text-sm font-medium text-stone-700 group-hover:text-forest">{service.title}</span>
                        <ChevronRight className="h-4 w-4 text-stone-400 group-hover:text-forest" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {article.faq.length > 0 && (
        <section className="bg-stone-50 py-16 md:py-24 border-t border-stone-200">
          <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
            <SectionHeader
              title="Sıkça Sorulan Sorular"
            />
            <div className="mt-10 rounded-sm border border-stone-200 bg-white p-6 shadow-sm md:p-8">
              <Accordion items={article.faq} />
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {article.relatedArticleSlugs.length > 0 && (
        <section className="bg-white py-16 md:py-24 border-t border-stone-200">
          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Daha Fazla Oku"
              title="İlgili Rehberler"
            />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {article.relatedArticleSlugs.map((slug) => (
                <RelatedArticleCard key={slug} articleSlug={slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Bahçeniz İçin Uygun Çözümü Konuşalım
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Alanın koşullarını ve ihtiyaçlarınızı paylaşarak Royal Peyzaj&apos;dan uzman bilgisi ve teklif alabilirsiniz.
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
