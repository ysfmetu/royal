import { Phone, MessageCircle } from "lucide-react";
import { companyContact } from "@/data/contact";

export default function MobileContactBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 flex lg:hidden"
      role="complementary"
      aria-label="Hızlı iletişim"
    >
      <a
        href={`tel:${companyContact.phoneE164}`}
        id="mobile-bar-phone"
        className="flex flex-1 min-h-[56px] items-center justify-center gap-2 bg-forest px-4 text-sm font-semibold text-cream transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cream"
        aria-label={`Ara: ${companyContact.phoneDisplay}`}
      >
        <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
        <span>Ara</span>
      </a>
      <div className="w-px bg-white/20" aria-hidden="true" />
      <a
        href={`https://wa.me/${companyContact.whatsappNumber}`}
        id="mobile-bar-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 min-h-[56px] items-center justify-center gap-2 bg-sage px-4 text-sm font-semibold text-cream transition-colors hover:bg-sage/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cream"
        aria-label="WhatsApp ile yazın"
      >
        <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
