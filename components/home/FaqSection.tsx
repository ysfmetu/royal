import SectionHeader from "@/components/ui/SectionHeader";
import Accordion from "@/components/ui/Accordion";

export default function FaqSection() {
  return (
    <section
      id="sss"
      className="bg-cream py-16 md:py-24"
      aria-labelledby="sss-baslik"
    >
      <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sık Sorulan Sorular"
          title="Merak Ettikleriniz"
          description="Hizmetlerimiz hakkında en sık sorulan soruları derledik."
        />
        <div className="mt-8">
          <Accordion />
        </div>
      </div>
    </section>
  );
}
