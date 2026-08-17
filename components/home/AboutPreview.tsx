import Link from "next/link";
import { Leaf, MapPin, Wrench } from "lucide-react";

const highlights = [
  {
    icon: MapPin,
    title: "Ankara Merkezli",
    description: "Ankara'nın tüm ilçelerinde keşif ve uygulama hizmeti veriyoruz.",
  },
  {
    icon: Leaf,
    title: "İklime Uygun Çözümler",
    description: "Ankara'nın karasal iklimine dayanıklı bitki ve malzeme seçimleri yapıyoruz.",
  },
  {
    icon: Wrench,
    title: "Tasarımdan Uygulamaya",
    description: "Konsept tasarımdan nihai uygulamaya kadar bütüncül bir hizmet sunuyoruz.",
  },
];

export default function AboutPreview() {
  return (
    <section
      className="bg-white py-16 md:py-24"
      aria-labelledby="hakkimizda-baslik"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Text column */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Hakkımızda
            </p>
            <h2
              id="hakkimizda-baslik"
              className="font-serif text-3xl font-semibold leading-tight text-stone-900 md:text-4xl"
            >
              Ankara&apos;nın Peyzaj Uzmanı
            </h2>
            <div className="mt-5 max-w-[62ch] space-y-4 text-base leading-relaxed text-stone-600">
              <p>
                Royal Peyzaj, Ankara merkezli olarak faaliyet gösteren bir peyzaj tasarım ve
                uygulama firmasıdır. Konut bahçelerinden kurumsal alanlara, rulo çimden doğal
                taş uygulamalarına kadar geniş bir yelpazede hizmet sunuyoruz.
              </p>
              <p>
                Her projeyi, müşterimizin yaşam tarzını, bahçenin fiziksel koşullarını ve
                Ankara&apos;nın iklimine özgü gereksinimleri göz önünde bulundurarak planlıyoruz.
                Amaçımız; estetik, işlevsel ve uzun ömürlü peyzaj alanları yaratmak.
              </p>
            </div>
            <Link
              href="/hakkimizda"
              id="about-more-btn"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 self-start rounded border-2 border-forest px-5 py-2 text-sm font-semibold text-forest transition-all duration-200 hover:bg-forest hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            >
              Daha Fazlası →
            </Link>
          </div>

          {/* Highlights column */}
          <div className="space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-sm border border-stone-100 bg-stone-50 p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-sm bg-forest/10">
                    <Icon className="h-5 w-5 text-forest" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-serif text-sm font-semibold text-stone-900 md:text-base">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
