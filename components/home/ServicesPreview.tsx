import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesPreview() {
  return (
    <section
      id="hizmetler"
      className="bg-cream py-16 md:py-24"
      aria-labelledby="hizmetler-baslik"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Hizmetlerimiz"
          title="Dış Mekân Uygulamalarımız"
          description="Yüzme havuzundan yapay kaya ve şelale uygulamalarına, dış cephe çevre düzenlemesinden kilit ve bordür taşına kadar farklı ihtiyaçlara yönelik çözümler sunuyoruz."
          titleClassName="text-stone-900"
        />

        {/* Desktop: 3 col grid | Mobile: 2 col grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/hizmetler"
            id="all-services-btn"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            Tüm Hizmetleri Gör →
          </Link>
        </div>
      </div>
    </section>
  );
}
