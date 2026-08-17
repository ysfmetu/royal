import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, MessageCircle, MapPin } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";
import ContactFaq from "@/components/contact/ContactFaq";
import { companyContact, ANKARA_DISTRICTS } from "@/data/contact";
import SectionHeader from "@/components/ui/SectionHeader";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "İletişim | Ankara Peyzaj Teklifi",
  description:
    "Ankara'da peyzaj tasarımı, bahçe düzenleme, rulo çim, otomatik sulama ve bahçe bakımı hakkında bilgi almak için Royal Peyzaj ile iletişime geçin.",
  alternates: {
    canonical: "/iletisim",
  },
  openGraph: {
    title: "İletişim | Ankara Peyzaj Teklifi",
    description: "Ankara'da peyzaj tasarımı, bahçe düzenleme, rulo çim, otomatik sulama ve bahçe bakımı hakkında bilgi almak için Royal Peyzaj ile iletişime geçin.",
    url: `${siteConfig.siteUrl}/iletisim`,
    type: "website",
  },
};

const steps = [
  { title: "Bilgilerinizi Paylaşın", description: "Formu doldurarak bahçenizin ihtiyaçlarını kısaca anlatın." },
  { title: "WhatsApp Görüşmesini Başlatın", description: "Tek tuşla talebinizi WhatsApp üzerinden bize iletin." },
  { title: "İhtiyaçlarınızı Birlikte Değerlendirelim", description: "En uygun çözüm ve keşif randevusu için görüşelim." }
];

export default function IletisimPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "url": `${siteConfig.siteUrl}/iletisim`,
        "name": "İletişim | Royal Peyzaj",
        "description": "Ankara'da peyzaj tasarımı ve bahçe düzenleme hizmetleri için iletişim bilgileri.",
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
            "name": "İletişim",
            "item": `${siteConfig.siteUrl}/iletisim`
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

      {/* Hero Section (50-60svh) */}
      <section className="relative flex min-h-[55svh] flex-col justify-center overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg"
            alt="Royal Peyzaj iletişim ve teklif talebi"
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-[#0d1f14]/85" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-20 md:px-6 md:pt-16 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                  Ana Sayfa
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <span className="text-white" aria-current="page">İletişim</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage md:text-sm">
              İLETİŞİM VE TEKLİF
            </p>
            <h1 className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:leading-[1.1]">
              Bahçeniz İçin İlk Adımı Birlikte Atalım
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              İhtiyacınız olan peyzaj hizmetini ve alanınızın özelliklerini paylaşın; görüşmeyi telefon veya WhatsApp üzerinden sürdürelim.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="bg-stone-50 py-12 border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href={`tel:${companyContact.phoneE164}`}
              className="flex items-center justify-center gap-3 rounded bg-white p-6 text-stone-900 shadow-sm transition-colors hover:bg-stone-100 ring-1 ring-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest">
                <Phone className="h-5 w-5" />
              </div>
              <span className="font-semibold">{companyContact.phoneDisplay}</span>
            </a>
            
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded bg-[#25D366]/10 p-6 text-stone-900 shadow-sm transition-colors hover:bg-[#25D366]/20 ring-1 ring-[#25D366]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span className="font-semibold">WhatsApp&apos;tan Yazın</span>
            </a>
            
            <div className="flex items-center justify-center gap-3 rounded bg-white p-6 text-stone-900 shadow-sm ring-1 ring-stone-200">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest">
                <MapPin className="h-5 w-5" />
              </div>
              <span className="font-semibold">Hizmet Merkezi: {companyContact.city}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h2 className="mb-6 font-serif text-3xl font-semibold leading-tight text-stone-900 md:text-4xl">
                Nasıl İlerliyor?
              </h2>
              
              <div className="mt-8 space-y-8">
                {steps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="mb-2 font-serif text-xl font-semibold text-stone-900">{step.title}</h3>
                      <p className="text-base text-stone-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Districts */}
      <section className="bg-stone-50 py-16 md:py-24 border-y border-stone-200">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <SectionHeader
            title="Ankara'da Hizmet Talebinizi İletin"
            description="Projenizin konumunu ve kapsamını paylaşarak hizmet uygunluğu hakkında bilgi alabilirsiniz."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {ANKARA_DISTRICTS.map((district) => (
              <span
                key={district}
                className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm"
              >
                {district}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <ContactFaq />

    </main>
  );
}
