import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Search, FileText, Hammer, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Peyzaj Hizmetleri | Royal Peyzaj",
  description: "Tasarımdan uygulamaya, rulo çimden otomatik sulamaya kadar Ankara'daki bahçeniz için profesyonel peyzaj çözümleri sunuyoruz.",
  alternates: {
    canonical: "/hizmetler",
  },
};

const PHONE_DISPLAY = "0532 489 56 99";
const PHONE_HREF = "tel:+905324895699";
const WHATSAPP_HREF = "https://wa.me/905324895699";

const approachSteps = [
  {
    icon: Search,
    title: "Alanı ve İhtiyaçları Anlama",
    description: "Bahçenizi yerinde inceler, beklentilerinizi ve alanın teknik gereksinimlerini belirleriz.",
  },
  {
    icon: FileText,
    title: "Uygun Çözümü Planlama",
    description: "Ankara'nın iklimine ve sizin yaşam tarzınıza en uygun peyzaj projesini oluştururuz.",
  },
  {
    icon: Hammer,
    title: "Profesyonel Uygulama",
    description: "Deneyimli ekibimizle planlanan projeyi özenli ve doğru tekniklerle hayata geçiririz.",
  },
  {
    icon: CheckCircle2,
    title: "Teslim ve Bakım Desteği",
    description: "Projeyi eksiksiz teslim eder, sonrasında sağlıklı gelişim için bakım desteği sunarız.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Internal Page Hero (55-65svh) */}
      <section className="relative flex min-h-[60svh] flex-col justify-center overflow-hidden bg-[#0d1f14]">
        {/* Background image & overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/tasarim.jpg"
            alt="Royal Peyzaj hizmetleri ve profesyonel bahçe çözümleri"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1f14]/80" />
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
                <span className="text-white" aria-current="page">Hizmetler</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage md:text-sm">
              ROYAL PEYZAJ HİZMETLERİ
            </p>
            <h1 className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.1]">
              Bahçeniz İçin Uçtan Uca Peyzaj Çözümleri
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Tasarımdan uygulamaya, çim ve sulama sistemlerinden düzenli bahçe bakımına kadar yaşam alanlarınıza özel çözümler sunuyoruz.
            </p>
            <Link
              href="/#iletisim"
              className="inline-flex min-h-[50px] items-center justify-center rounded bg-sage px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-sage/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              Ücretsiz Keşif Talep Et
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Hizmetlerimiz"
            title="Sizin İçin Ne Yapabiliriz?"
            description="Bahçenizin ihtiyacı olan tüm peyzaj çalışmalarını tek elden, güvenle ve profesyonelce sunuyoruz."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Working Approach */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Yaklaşımımız"
            title="Nasıl Çalışıyoruz?"
            description="Başarılı bir projenin sırrı, doğru planlama ve titiz uygulamadır."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {approachSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-start rounded-sm border border-stone-100 bg-stone-50 p-6 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-sm bg-forest/10">
                    <Icon className="h-6 w-6 text-forest" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-serif text-lg font-semibold text-stone-900">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-semibold text-white md:text-4xl">
            Bahçeniz İçin Doğru Çözümü Birlikte Planlayalım
          </h2>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={PHONE_HREF}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded bg-white px-8 py-3 text-sm font-semibold text-forest transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {PHONE_DISPLAY}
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
