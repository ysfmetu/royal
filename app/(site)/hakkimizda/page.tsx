import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, MessageCircle, Ruler, Sun, LayoutTemplate, Layers } from "lucide-react";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { siteConfig } from "@/config/site";

const PHONE_DISPLAY = "0532 489 56 99";
const PHONE_HREF = "tel:+905324895699";
const WHATSAPP_HREF = "https://wa.me/905324895699";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Ankara'nın iklimine ve yapısına uygun, yenilikçi, sürdürülebilir ve estetik bahçe projeleri üreten Royal Peyzaj'ı yakından tanıyın.",
  alternates: {
    canonical: "/hakkimizda",
  },
  openGraph: {
    title: "Hakkımızda | Royal Peyzaj",
    description: "Ankara'nın iklimine ve yapısına uygun, yenilikçi, sürdürülebilir ve estetik bahçe projeleri üreten Royal Peyzaj'ı yakından tanıyın.",
    url: `${siteConfig.siteUrl}/hakkimizda`,
    type: "website",
  },
};

const principles = [
  {
    icon: Ruler,
    title: "Alana Özel Planlama",
    description: "Alanı, kullanım beklentilerini ve çevresel koşulları birlikte değerlendiririz.",
  },
  {
    icon: Sun,
    title: "Ankara İklimine Uygunluk",
    description: "Bitki ve uygulama seçeneklerini Ankara'nın karasal iklim koşullarını dikkate alarak planlarız.",
  },
  {
    icon: LayoutTemplate,
    title: "Estetik ve İşlev Dengesi",
    description: "Görsel bütünlüğü, kullanım kolaylığı ve bakım ihtiyaçlarıyla birlikte ele alırız.",
  },
  {
    icon: Layers,
    title: "Bütüncül Uygulama",
    description: "Bitkilendirme, çim, sulama ve yapısal peyzaj öğelerinin uyum içinde çalışmasını hedefleriz.",
  },
];

const thinkingSteps = [
  {
    title: "Alanı Anlamak",
    description: "Bahçenin mevcut koşullarını ve kullanıcı beklentilerini değerlendiririz.",
  },
  {
    title: "Bütünü Planlamak",
    description: "Bitkisel ve yapısal peyzaj bileşenlerini aynı plan içinde ele alırız.",
  },
  {
    title: "Uygulanabilir Çözüm Geliştirmek",
    description: "Bakım ihtiyacı, mevsimsel koşullar ve kullanım biçimiyle uyumlu seçenekler oluştururuz.",
  },
];

const ankaraDistricts = [
  "Çankaya", "Gölbaşı", "İncek", "Çayyolu", "Ümitköy", "Yaşamkent", "Bağlıca", "Eryaman", "Yenimahalle", "Keçiören"
];

export default function AboutPage() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "url": `${siteConfig.siteUrl}/hakkimizda`,
        "name": "Hakkımızda | Royal Peyzaj",
        "description": "Ankara merkezli Royal Peyzaj'ın peyzaj tasarımı, bahçe düzenleme, rulo çim, otomatik sulama, bakım ve yapısal peyzaj hizmetlerine yaklaşımı.",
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
            "name": "Hakkımızda",
            "item": `${siteConfig.siteUrl}/hakkimizda`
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

      {/* Hero Section (60-70svh) */}
      <section className="relative flex min-h-[65svh] flex-col justify-center overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/services/tasarim.jpg"
            alt="Royal Peyzaj peyzaj tasarımı ve uygulama alanı"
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
                <span className="text-white" aria-current="page">Hakkımızda</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sage md:text-sm">
              ROYAL PEYZAJ
            </p>
            <h1 className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.1]">
              Doğayı, Mimariyi ve Yaşamı Bir Araya Getiriyoruz
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Ankara merkezli Royal Peyzaj olarak, açık alanları estetik, işlevsel ve uzun ömürlü yaşam alanlarına dönüştürmeye odaklanıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach (Two Columns) */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col justify-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                BİZİM YAKLAŞIMIMIZ
              </p>
              <h2 className="mb-6 font-serif text-3xl font-semibold leading-tight text-stone-900 md:text-4xl">
                Her Alanı Kendi Koşullarıyla Değerlendiriyoruz
              </h2>
              <div className="prose prose-stone text-base leading-relaxed text-stone-600">
                <p>
                  Her bahçenin ölçüsü, kullanımı, güneş alma durumu, toprak yapısı ve bakım ihtiyacı farklıdır. Bu nedenle hazır çözümler yerine alanın gerçek ihtiyaçlarını anlamaya dayanan bir yaklaşım benimsiyoruz.
                </p>
                <p>
                  Bitkisel tasarım, çim alanlar, sulama altyapısı ve sert zemin uygulamalarını birbirinden bağımsız değil, aynı yaşam alanının parçaları olarak ele alıyoruz. Amacımız yalnızca ilk gün güzel görünen değil, zaman içinde gelişimini sürdürebilen peyzaj alanları oluşturmaktır.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm shadow-xl lg:aspect-auto lg:h-[600px]">
              <Image
                src="/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg"
                alt="Temsilî saha planlaması ve peyzaj uygulama görünümü"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute right-4 top-4 rounded bg-white/90 px-3 py-1.5 text-xs font-medium text-stone-800 shadow-sm backdrop-blur-sm">
                Temsilî görsel
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Temel Prensipler"
            title="Bizi Yönlendiren Standartlar"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex flex-col rounded-sm bg-white p-8 shadow-sm ring-1 ring-stone-100 transition-shadow hover:shadow-md">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm bg-forest/10">
                    <Icon className="h-7 w-7 text-forest" aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-12 md:flex md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                Neler Yapıyoruz?
              </p>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-stone-900 md:text-4xl">
                Hizmet Kapsamımız
              </h2>
            </div>
            <Link
              href="/hizmetler"
              className="mt-6 inline-flex items-center text-sm font-semibold text-forest underline hover:text-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest md:mt-0"
            >
              Tüm Hizmetleri İncele
            </Link>
          </div>
          <div className="grid grid-cols-1 divide-y divide-stone-100 border-y border-stone-100">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/hizmetler/${service.slug}`}
                className="group flex flex-col items-start gap-4 py-8 transition-colors hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6"
              >
                <div className="max-w-3xl">
                  <h3 className="mb-2 font-serif text-xl font-semibold text-stone-900 group-hover:text-forest">
                    {service.title}
                  </h3>
                  <p className="text-base text-stone-600">
                    {service.shortDescription}
                  </p>
                </div>
                <div className="flex items-center text-sm font-medium text-sage sm:flex-shrink-0">
                  İncele <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Think */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-semibold text-white md:text-4xl">
              Nasıl Düşünüyoruz?
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12 lg:gap-16">
            {thinkingSteps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-white/20 text-xl font-bold text-white">
                  {index + 1}
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ankara Focus */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="mb-6 font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
                Ankara&apos;nın Farklı Bölgelerine Uygun Peyzaj Yaklaşımı
              </h2>
              <div className="prose prose-stone text-base leading-relaxed text-stone-600">
                <p>
                  Ankara&apos;nın karasal iklimi; sıcaklık farkları, don koşulları ve su kullanımının dikkatli planlanmasını gerektirir. Bitki ve malzeme seçimlerimizde bölgesel koşulları temel kriter olarak alıyoruz.
                </p>
                <p>
                  Projenizin konumu ve kapsamı hakkında bilgi almak için bizimle iletişime geçebilirsiniz.
                </p>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-3">
                {ankaraDistricts.map((district) => (
                  <span
                    key={district}
                    className="rounded border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm"
                  >
                    {district}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Transition */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Örnek Çalışmalar"
            title="Peyzaj Yaklaşımımızı Proje Sunumlarıyla İnceleyin"
            description="Farklı alan ve ihtiyaçlar için hazırlanan temsilî proje sunumlarını keşfedin."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-4xl lg:mx-auto">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/projeler"
              className="inline-flex min-h-[46px] items-center justify-center rounded border-2 border-forest px-7 py-2.5 text-sm font-semibold text-forest transition-all duration-200 hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              Tüm Proje Sunumlarını İncele
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Alanınız İçin Birlikte Düşünelim
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Bahçenizin ihtiyaçlarını ve uygulanabilir peyzaj seçeneklerini konuşmak için Royal Peyzaj ile iletişime geçin.
          </p>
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
