export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "ucretsiz-kesif",
    question: "Ücretsiz keşif hizmetiniz var mı?",
    answer:
      "Evet, Ankara genelinde keşif ziyaretleri gerçekleştiriyoruz. Bahçenizi yerinde inceleyerek size ihtiyaçlarınıza ve bütçenize uygun önerilerde bulunuyoruz. Keşif randevusu için bizi arayabilir ya da WhatsApp üzerinden ulaşabilirsiniz.",
  },
  {
    id: "sure",
    question: "Peyzaj uygulaması ne kadar sürer?",
    answer:
      "Proje süresi, çalışmanın kapsamına göre değişir. Küçük ölçekli bahçe düzenleme çalışmaları birkaç günde tamamlanabilirken, büyük peyzaj tasarım ve uygulama projeleri birkaç haftaya uzayabilir. Keşif sonrasında hazırlanan teklifte tahmini süre de belirtilir.",
  },
  {
    id: "ankara-iklimi",
    question: "Ankara'nın iklimine uygun bitkiler kullanıyor musunuz?",
    answer:
      "Evet, bitkisel seçimlerimizde Ankara'nın karasal iklimini, kış soğuklarını ve yaz kuraklığını dikkate alıyoruz. Kışa dayanıklı, az su tüketimli ve bölgeye adapte olmuş yerli ve yabancı türleri tercih ediyoruz.",
  },
  {
    id: "bakim",
    question: "Uygulama sonrasında bahçe bakımı yapıyor musunuz?",
    answer:
      "Evet, tamamlanan projeler için periyodik bahçe bakım paketi sunuyoruz. Budama, gübreleme, ilaçlama ve mevsimlik bitki değişimi gibi hizmetleri içeren bakım programları hazırlıyoruz. Detaylar için bizimle iletişime geçebilirsiniz.",
  },
  {
    id: "sulama",
    question: "Otomatik sulama sistemi kuruyor musunuz?",
    answer:
      "Evet, hem damlama hem de fiskiyeli otomatik sulama sistemleri tasarlıyor ve kuruyoruz. Zaman ayarlı, bölge bazlı akıllı sistemler sayesinde bahçeniz gereksiz su harcamadan, düzenli olarak sulanmaya devam eder.",
  },
];
