import Link from "next/link";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { navItems } from "@/data/navigation";
import { services } from "@/data/services";
import { companyContact } from "@/data/contact";
import { siteConfig } from "@/config/site";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <p className="font-serif text-2xl font-bold tracking-wide text-cream">
                ROYAL
              </p>
              <p className="text-xs font-light uppercase tracking-[0.3em] text-cream/75">
                PEYZAJ
              </p>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-cream/80">
              Ankara&apos;da peyzaj tasarımı, bahçe düzenleme ve uygulama hizmetleri.
            </p>
            <div className="space-y-2">
              <a
                href={`tel:${companyContact.phoneE164}`}
                className="flex items-center gap-2 text-sm text-cream/80 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                <Phone className="h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                {companyContact.phoneDisplay}
              </a>
              <span className="flex items-center gap-2 text-sm text-cream/80">
                <MapPin className="h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                {companyContact.city}, Türkiye
              </span>
              <a
                href={`https://wa.me/${companyContact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-cream/80 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0 text-sage" aria-hidden="true" />
                WhatsApp ile Yazın
              </a>
            </div>
          </div>

          {/* Hizmetler */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/90">
              Hizmetler
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetler/${service.slug}`}
                    className="text-sm text-cream/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kurumsal */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/90">
              Kurumsal
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-cream/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim CTA */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/90">
              Hemen Ulaşın
            </h3>
            <p className="mb-4 text-sm text-cream/80">
              Bahçeniz için ücretsiz keşif ve fiyat teklifi almak isterseniz bizi arayın.
            </p>
            <a
              href={`tel:${companyContact.phoneE164}`}
              id="footer-phone-btn"
              className="mb-3 flex min-h-[44px] items-center justify-center gap-2 rounded bg-sage px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-sage/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {companyContact.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${companyContact.whatsappNumber}`}
              id="footer-whatsapp-btn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded border border-cream/20 px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-cream/60 md:flex-row md:px-6 lg:px-8">
          <p>
            © {CURRENT_YEAR} {siteConfig.name}. Tüm hakları saklıdır.{" "}
            |{" "}
            <a
              href="https://imerasoft.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              İmerasoft
            </a>{" "}
            tarafından geliştirilmiştir.
          </p>
          <div className="flex gap-4">
            <span className="text-cream/40" title="Hukuki sayfalar yakında eklenecektir">
              Gizlilik Politikası
            </span>
            <span className="text-cream/40" title="Hukuki sayfalar yakında eklenecektir">
              KVKK
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
