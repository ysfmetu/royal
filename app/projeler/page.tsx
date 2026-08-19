import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Phone, MessageCircle } from "lucide-react";
import ProjectList from "@/components/projects/ProjectList";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Peyzaj Proje Sunumları | Royal Peyzaj Ankara",
  description: "Royal Peyzaj'ın villa bahçesi, bahçe yenileme, peyzaj uygulama, otomatik sulama ve çim çözümlerine yönelik proje sunumlarını inceleyin.",
  alternates: {
    canonical: "/projeler",
  },
};

const PHONE_DISPLAY = "0532 489 56 99";
const PHONE_HREF = "tel:+905324895699";
const WHATSAPP_HREF = "https://wa.me/905324895699";

export default function ProjectsPage() {
  return (
    <main>
      {/* Internal Page Hero (55-65svh) */}
      <section className="relative flex min-h-[60svh] flex-col justify-center overflow-hidden bg-[#0d1f14]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-poster.jpg"
            alt="Royal Peyzaj portfolyosu ve peyzaj proje örnekleri"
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
                <span className="text-white" aria-current="page">Projeler</span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sage md:text-sm">
                ROYAL PEYZAJ PORTFOLYOSU
              </p>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-sm">
                Temsilî İçerik
              </span>
            </div>
            
            <h1 className="mb-5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.1]">
              Yaşam Alanlarına İlham Veren Peyzaj Çözümleri
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Farklı alan ve ihtiyaçlar için geliştirdiğimiz peyzaj yaklaşımını proje sunumları üzerinden inceleyin.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid with Client-Side Filtering */}
      <section className="bg-stone-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <ProjectList initialProjects={projects} />
        </div>
      </section>

      {/* Portfolio Description Note */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <div className="rounded-sm bg-stone-50 p-6 shadow-sm ring-1 ring-stone-100 md:p-8">
            <p className="text-sm leading-relaxed text-stone-600 md:text-base mb-6">
              Bu sayfadaki görseller ve proje bilgileri, Royal Peyzaj&apos;ın hizmet yaklaşımını, tasarım dilini ve çalışma prensiplerini detaylandırmak amacıyla hazırlanmış temsilî sunumlardır. Tümüyle gerçek potansiyelleri yansıtan bu sunumlar, tamamlanan projelerimizin fotoğrafları ile periyodik olarak güncellenecektir.
            </p>
            <Link href="/uygulamalar" className="inline-flex items-center justify-center rounded bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest/90">
              Saha Uygulamaları Galerisine Göz Atın <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-forest py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            Kendi Alanınız İçin Bir Peyzaj Planlayalım
          </h2>
          <p className="mb-8 text-base text-white/80 md:text-lg">
            Bahçenizi ve ihtiyaçlarınızı değerlendirmek için Royal Peyzaj ile iletişime geçin.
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
