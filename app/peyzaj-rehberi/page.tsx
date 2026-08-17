import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import GuideList from "@/components/guide/GuideList";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Peyzaj Rehberi | Ankara Bahçe Tasarım ve Bakım Fikirleri",
  description:
    "Ankara'nın iklimine uygun bahçe tasarımı, rulo çim uygulaması, otomatik sulama sistemleri ve mevsimsel peyzaj bakım önerileri.",
  alternates: {
    canonical: "/peyzaj-rehberi",
  },
  openGraph: {
    title: "Peyzaj Rehberi | Ankara Bahçe Tasarım ve Bakım Fikirleri",
    description: "Ankara'nın iklimine uygun bahçe tasarımı, rulo çim uygulaması, otomatik sulama sistemleri ve mevsimsel peyzaj bakım önerileri.",
    url: `${siteConfig.siteUrl}/peyzaj-rehberi`,
    type: "website",
  },
};

export default function PeyzajRehberiPage() {
  return (
    <main>
      {/* Hero Section (55-65svh) */}
      <section className="relative flex min-h-[60svh] flex-col justify-center overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg"
            alt="Ankara peyzaj uygulama ve bahçe planlaması"
            fill
            priority
            sizes="100vw"
            className="object-cover"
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
                <span className="text-white" aria-current="page">Peyzaj Rehberi</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage md:text-sm">
              PEYZAJ REHBERİ
            </p>
            <h1 className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:leading-[1.1]">
              Bahçenizi Planlarken İhtiyacınız Olan Bilgiler
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Ankara&apos;nın iklim koşullarından çim ve sulama sistemlerine, mevsimsel bakımdan peyzaj bütçesine kadar uygulama öncesinde bilmeniz gerekenleri keşfedin.
            </p>
          </div>
        </div>
      </section>

      {/* Guide List with Filtering (Client Component) */}
      <section className="bg-stone-50 min-h-[50vh]">
        <GuideList />
      </section>

      {/* Services CTA */}
      <section className="bg-white py-16 md:py-24 border-t border-stone-200">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
            Uygulama İçin Profesyonel Destek Alın
          </h2>
          <p className="mb-8 text-base text-stone-600 md:text-lg">
            Alanınız için uygun peyzaj çözümünü değerlendirmek üzere Royal Peyzaj hizmetlerini inceleyin.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/hizmetler"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded bg-forest px-8 py-3 text-sm font-semibold text-cream transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:w-auto"
            >
              Hizmetleri İncele
            </Link>
            <Link
              href="/iletisim"
              className="inline-flex min-h-[52px] w-full items-center justify-center rounded border-2 border-forest bg-transparent px-8 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:w-auto"
            >
              İletişime Geç
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
