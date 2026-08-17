import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

export default function FieldWorkShowcase() {
  return (
    <section className="bg-forest py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeader
          eyebrow="SAHADAN"
          title="Uygulama Sürecinden Görüntüler"
          description="Peyzaj uygulamalarında hazırlık, altyapı ve tamamlanmış alanlardan gerçek saha görüntüleri."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Hazırlık ve Uygulama */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded shadow-lg">
              <Image
                src="/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-5.jpeg"
                alt="Hazırlık ve uygulama aşaması sahadan görünüm"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <h3 className="text-center font-semibold text-cream">
              Hazırlık ve Uygulama
            </h3>
          </div>

          {/* Tamamlanmış Alan */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded shadow-lg">
              <Image
                src="/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-6.jpeg"
                alt="Tamamlanmış saha görünümü"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <h3 className="text-center font-semibold text-cream">
              Tamamlanmış Alan
            </h3>
          </div>

          {/* Uygulama Detayı */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded shadow-lg">
              <Image
                src="/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg"
                alt="Saha uygulama teknik detayı"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <h3 className="text-center font-semibold text-cream">
              Uygulama Detayı
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
