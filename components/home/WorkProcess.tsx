import { Search, FileText, Hammer, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Ücretsiz Keşif",
    description:
      "Bahçenizi yerinde inceler, ihtiyaçlarınızı dinler ve size en uygun çözümü planlarız.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Tasarım ve Teklif",
    description:
      "Projenize özel peyzaj tasarımı ve şeffaf fiyat teklifini hazırlayıp sunarız.",
  },
  {
    icon: Hammer,
    number: "03",
    title: "Profesyonel Uygulama",
    description:
      "Deneyimli ekibimizle zamanında ve özenli biçimde uygulamayı gerçekleştiririz.",
  },
  {
    icon: CheckCircle2,
    number: "04",
    title: "Teslim ve Bakım",
    description:
      "Projeyi teslim eder, bakım önerilerini paylaşır ve ihtiyaç duyduğunuzda yanınızda oluruz.",
  },
];

export default function WorkProcess() {
  return (
    <section
      className="bg-forest py-16 md:py-24"
      aria-labelledby="surec-baslik"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        {/* Section header — all light on dark */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
            Nasıl Çalışırız
          </p>
          <h2
            id="surec-baslik"
            className="font-serif text-3xl font-semibold leading-tight text-white md:text-4xl"
          >
            Dört Adımda Mükemmel Bahçe
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Keşiften teslime kadar her aşamada şeffaf ve profesyonel bir süreç yürütürüz.
          </p>
        </div>

        {/* Steps grid — horizontal desktop, vertical mobile */}
        <div className="mt-12 grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col">
                {/* Desktop connector line */}
                {index < steps.length - 1 && (
                  <div
                    className="absolute top-7 hidden h-px border-t border-dashed border-white/20 lg:block"
                    style={{
                      left: "calc(50% + 2rem)",
                      width: "calc(100% - 1rem)",
                    }}
                    aria-hidden="true"
                  />
                )}

                {/* Mobile connector line (vertical) */}
                {index < steps.length - 1 && (
                  <div
                    className="absolute left-7 top-16 h-[calc(100%+2rem)] w-px border-l border-dashed border-white/20 sm:hidden"
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-start gap-4 lg:flex-col lg:items-start lg:gap-0">
                  {/* Icon circle */}
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full border border-sage/50 bg-sage/25 lg:mb-4">
                    <Icon className="h-6 w-6 text-sage" aria-hidden="true" />
                  </div>

                  {/* Text content */}
                  <div className="flex-1 lg:flex-none">
                    {/* Step number */}
                    <p className="mb-1 font-serif text-2xl font-bold text-white/25 lg:mb-2 lg:text-4xl">
                      {step.number}
                    </p>
                    <h3 className="mb-2 font-serif text-base font-semibold text-white md:text-lg">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/75">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
