import { Phone, MessageCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactForm from "@/components/contact/ContactForm";
import { companyContact } from "@/data/contact";

export default function ContactSection() {
  return (
    <section
      id="iletisim"
      className="bg-white py-16 md:py-24"
      aria-labelledby="iletisim-baslik"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <SectionHeader
          eyebrow="İletişim ve Teklif"
          title="Hemen Başlayalım"
          description="Bahçeniz için ücretsiz keşif ve fiyat teklifi almak isterseniz formu doldurun veya bizi arayın."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Contact info panel */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-sm bg-forest p-7 text-white">
              <h3 className="mb-5 font-serif text-lg font-semibold text-white">
                Doğrudan Ulaşın
              </h3>

              <a
                href={`tel:${companyContact.phoneE164}`}
                id="contact-phone-btn"
                className="mb-3 flex min-h-[48px] items-center gap-3 rounded border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Phone className="h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                {companyContact.phoneDisplay}
              </a>

              <a
                href={`https://wa.me/${companyContact.whatsappNumber}`}
                id="contact-whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                WhatsApp ile Yazın
              </a>

              <hr className="my-6 border-white/15" />

              <div className="space-y-2.5 text-sm text-white/70">
                <p>
                  <span className="font-medium text-white">Konum:</span>{" "}
                  {companyContact.city}, Türkiye
                </p>
                <p>
                  <span className="font-medium text-white">Telefon:</span>{" "}
                  {companyContact.phoneDisplay}
                </p>
                <p className="leading-relaxed">
                  Keşif randevularınız için sizi en kısa sürede geri arayacağız.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}
