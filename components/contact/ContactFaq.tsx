import Accordion from "@/components/ui/Accordion";

const faqItems = [
  {
    question: "Teklif almak için hangi bilgileri paylaşmalıyım?",
    answer: "Doğru bir teklif sunabilmemiz için projenizin bulunduğu ilçe, ilgilendiğiniz temel hizmetler ve alanın yaklaşık metrekaresi (veya genel durumu) hakkında bilgi vermeniz başlangıç için yeterlidir."
  },
  {
    question: "Bahçemin fotoğraflarını nasıl gönderebilirim?",
    answer: "Form üzerinden WhatsApp görüşmesini başlattıktan sonra bahçenizin fotoğraflarını sohbet ekranından gönderebilirsiniz. Fotoğraflar alanı çok daha hızlı analiz etmemizi sağlar."
  },
  {
    question: "Keşif süreci nasıl planlanır?",
    answer: "WhatsApp veya telefon üzerinden yaptığımız ön görüşme sonrasında, alanın mevcut durumunu yerinde incelemek üzere ekibimizle birlikte uygun olduğunuz bir gün ve saatte ücretsiz keşif ziyareti gerçekleştiriyoruz."
  },
  {
    question: "Ankara dışındaki projeler için iletişime geçebilir miyim?",
    answer: "Royal Peyzaj olarak önceliğimiz ve ana hizmet bölgemiz Ankara ve ilçeleridir. Ancak çok büyük ölçekli özel projeler için şehir dışı taleplerini de proje bazlı değerlendirebiliyoruz."
  }
];

export default function ContactFaq() {
  return (
    <section className="bg-stone-50 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold text-stone-900 md:text-4xl">
            Sıkça Sorulan Sorular
          </h2>
          <p className="mt-4 text-base text-stone-600">
            İletişim ve teklif süreci hakkında merak edilenler.
          </p>
        </div>
        
        <div className="rounded-sm border border-stone-200 bg-white p-6 shadow-sm md:p-8">
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
