import { MediaCategorySlug } from "./media-categories";

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceSEO {
  title: string;
  description: string;
}

export interface Service {
  slug: MediaCategorySlug;
  title: string;
  shortDescription: string;
  description: string;
  seo: ServiceSEO;
  benefits: string[];
  process: ServiceProcessStep[];
  faq: ServiceFAQ[];
}

export const services: Service[] = [
  {
    slug: "yuzme-havuzu",
    title: "Yüzme Havuzu",
    shortDescription: "Bahçe ve yaşam alanlarına uygun yüzme havuzu çözümlerini, havuz çevresi ve peyzaj düzenlemesiyle birlikte ele alıyoruz.",
    description: "Yüzme havuzu projelerimizde, havuzun yalnızca teknik bir yapı olmasının ötesine geçerek onu çevresiyle bütünleşik bir yaşam alanı olarak ele alıyoruz. İhtiyaçlarınızı dinliyor, alanın fiziksel şartlarını analiz ediyor ve havuz konumlandırmasından çevre düzenlemesine kadar tüm süreçleri koordine ediyoruz. Uygulama kapsamı, alanın mevcut koşulları ve proje ihtiyaçları değerlendirildikten sonra netleştirilir.",
    seo: {
      title: "Yüzme Havuzu Uygulamaları ve Çevre Düzenlemesi | Royal Peyzaj",
      description: "Ankara'da bahçe ve dış mekânlarınıza uygun, peyzajla bütünleşik yüzme havuzu çözümleri ve çevre düzenlemesi uygulamaları."
    },
    benefits: [
      "Mekâna özgü tasarım ve konumlandırma",
      "Havuz çevresi peyzajıyla görsel bütünlük",
      "Kullanım ihtiyaçlarına uygun malzeme ve form seçimi",
      "Tüm uygulama aşamalarının profesyonel koordinasyonu"
    ],
    process: [
      {
        title: "Alanın Değerlendirilmesi",
        description: "Arazinin eğimi, güneş alma durumu ve yapıya olan mesafesi incelenir."
      },
      {
        title: "Tasarım ve Konumlandırma",
        description: "Havuzun kullanım amacı ve çevresiyle uyumu planlanır."
      },
      {
        title: "Uygulama Koordinasyonu",
        description: "Kazı, altyapı ve çevre düzenleme süreçleri birbiriyle uyumlu olarak yürütülür."
      },
      {
        title: "Peyzaj Entegrasyonu",
        description: "Havuz çevresine uygun bitkisel ve yapısal peyzaj elemanları uygulanır."
      }
    ],
    faq: [
      {
        question: "Uygulama süreci ne kadar sürer?",
        answer: "Uygulama kapsamı, alanın büyüklüğü ve altyapı durumuna bağlı olarak değişir. Kesin planlama keşif sonrası yapılır."
      }
    ]
  },
  {
    slug: "selale",
    title: "Şelale",
    shortDescription: "Bahçe ve havuz alanlarına hareket, ses ve doğal bir atmosfer kazandıran dekoratif şelale uygulamaları gerçekleştiriyoruz.",
    description: "Dış mekânlarınıza doğal su sesi ve hareketli bir görsel katmak için dekoratif şelale uygulamaları tasarlıyoruz. Bahçenizin genel stiline, mevcut havuz veya yapay kaya alanlarına tam uyumlu projeler geliştirerek, su dolaşım sistemlerini doğru konumlandırıyoruz. Görsel ve mekânsal bütünlüğü sağlamak odak noktamızdır.",
    seo: {
      title: "Şelale ve Su Ögesi Uygulamaları | Royal Peyzaj",
      description: "Bahçe ve havuzlarınıza doğal bir görünüm katan dekoratif şelale ve su ögesi uygulamaları tasarlıyoruz."
    },
    benefits: [
      "Mekâna canlılık ve doğal su sesi kazandırma",
      "Mevcut peyzaj dokusu ile uyumlu tasarım",
      "Yapay kaya uygulamaları ile bütünlük",
      "Dayanıklı ve uzun ömürlü su dolaşım altyapısı"
    ],
    process: [
      {
        title: "Alan Analizi",
        description: "Şelalenin uygulanacağı alan, su tesisatı ve peyzaj uyumu değerlendirilir."
      },
      {
        title: "Görsel Tasarım",
        description: "Şelalenin yüksekliği, formu ve çevresel yapı taşları belirlenir."
      },
      {
        title: "Altyapı",
        description: "Su dolaşım motorları ve tesisat altyapısı kurulur."
      },
      {
        title: "Sonlandırma",
        description: "Doğal veya yapay taş uygulamaları ile çevre düzenlemesi tamamlanır."
      }
    ],
    faq: [
      {
        question: "Şelale için çok geniş bir alan gerekir mi?",
        answer: "Hayır, alanın büyüklüğüne göre ölçeklendirilebilen farklı şelale tasarımları uygulanabilir."
      }
    ]
  },
  {
    slug: "yapay-kaya",
    title: "Yapay Kaya",
    shortDescription: "Havuz, şelale ve bahçe düzenlemelerinde kullanılmak üzere mekâna uyumlu yapay kaya uygulamaları tasarlıyor ve uyguluyoruz.",
    description: "Bahçenizde doğal kaya formlarını aratmayacak dekoratif yapay kaya uygulamaları ile dikkat çekici peyzaj elemanları yaratıyoruz. Havuz kenarlarında, şelale formlarında veya dış mekân dekorasyonunda kullanılan yapay kayalar, mevcut çevre düzenlemesiyle görsel bir bütünlük sağlar.",
    seo: {
      title: "Yapay Kaya ve Dekoratif Çevre Uygulamaları | Royal Peyzaj",
      description: "Havuz ve şelale çevrelerinde doğal görünüm sunan dekoratif yapay kaya uygulamaları."
    },
    benefits: [
      "Doğal kaya görünümü sağlayan yüzey çalışmaları",
      "Alanın ölçülerine göre serbest form tasarımı",
      "Havuz ve şelalelerle görsel bütünlük sağlama",
      "Dış mekân koşullarına dayanıklılık"
    ],
    process: [
      {
        title: "İhtiyaç Analizi",
        description: "Uygulama alanına uygun kaya formu ve ebatları belirlenir."
      },
      {
        title: "İskelet Kurulumu",
        description: "Tasarım için gereken altyapı ve karkas sistemi inşa edilir."
      },
      {
        title: "Yüzey Çalışması",
        description: "Doğal doku kazandırmak için sıva ve renklendirme işlemleri yapılır."
      },
      {
        title: "Peyzaj Uyumu",
        description: "Bitkilendirme ve çevre düzenlemesi ile kaya uygulaması bütünleştirilir."
      }
    ],
    faq: [
      {
        question: "Yapay kaya uygulamaları her bahçeye uygun mudur?",
        answer: "Evet, her alana ve tasarım konseptine göre özel olarak şekillendirilip uygulanabilir."
      }
    ]
  },
  {
    slug: "dis-cephe",
    title: "Dış Cephe",
    shortDescription: "Bina çevresi, giriş ve geçiş alanlarını yapının mimarisiyle uyumlu, düzenli ve işlevsel dış mekânlara dönüştürüyoruz.",
    description: "Binanızı dış dünyayla bağlayan dış cephe çevresinde, giriş ve geçiş alanlarını yapının mimari diline uyumlu bir şekilde düzenliyoruz. Dış alan uygulamalarımız sadece estetik değil, aynı zamanda kullanım ihtiyaçlarına yönelik zemin düzenlemeleri ve fonksiyonel çözümleri kapsar.",
    seo: {
      title: "Dış Cephe Çevre Düzenleme ve Zemin Uygulamaları | Royal Peyzaj",
      description: "Bina çevresi ve giriş alanlarını mimari ile bütünleştiren işlevsel dış mekân ve peyzaj düzenlemeleri."
    },
    benefits: [
      "Yapı mimarisi ile çevre arasında görsel uyum",
      "Giriş ve yaya geçiş yollarının düzenlenmesi",
      "Kullanım amacına uygun dayanıklı zemin uygulamaları",
      "Bütüncül bir çevresel görünüm"
    ],
    process: [
      {
        title: "Alan Tespiti",
        description: "Bina çevresindeki geçiş ve kullanım alanları incelenir."
      },
      {
        title: "Düzenleme Planı",
        description: "Zemin, geçiş ve sınır hatları mimari yapıya uygun şekilde projelendirilir."
      },
      {
        title: "Zemin Hazırlığı",
        description: "Uygulama alanında gerekli kot ve altyapı çalışmaları tamamlanır."
      },
      {
        title: "Uygulama",
        description: "Sert zemin ve dış alan düzenleme işlemleri eksiksiz şekilde bitirilir."
      }
    ],
    faq: [
      {
        question: "Dış cephe hizmetiniz bina boyamasını kapsıyor mu?",
        answer: "Hayır, dış cephe hizmetimiz bina çevresindeki alanların ve geçiş hatlarının peyzaj-zemin düzenlemelerini kapsamaktadır."
      }
    ]
  },
  {
    slug: "kilit-tasi",
    title: "Kilit Taşı",
    shortDescription: "Araç yolları, yaya geçişleri ve dış mekân zeminleri için düzenli ve kullanışlı kilit taşı uygulamaları gerçekleştiriyoruz.",
    description: "Araç park alanları, yaya yolları ve bahçe geçiş hatları için sağlam ve dayanıklı kilit taşı çözümleri sunuyoruz. Uygulama alanında doğru zemin hazırlığı ve kenar-eğim düzenlemesi yapılarak, hem estetik hem de uzun ömürlü sert zemin alanları oluşturulur.",
    seo: {
      title: "Kilit Taşı ve Sert Zemin Uygulamaları | Royal Peyzaj",
      description: "Araç ve yaya yolları için estetik, dayanıklı ve uzun ömürlü kilit taşı döşeme hizmetleri."
    },
    benefits: [
      "Araç ve yaya trafiğine uygun sağlam zemin",
      "Görsel olarak düzenli ve temiz hatlar",
      "Uzun ömürlü kullanım",
      "Alanın ihtiyacına göre desen ve renk alternatifleri"
    ],
    process: [
      {
        title: "Keşif ve Ölçüm",
        description: "Döşeme yapılacak alanın sınırları ve kot seviyeleri belirlenir."
      },
      {
        title: "Zemin Hazırlığı",
        description: "Uzun ömürlü bir uygulama için alt zemin sıkıştırılarak tesviye edilir."
      },
      {
        title: "Uygulama",
        description: "Seçilen kilit taşları projeye uygun desen ve formda yerleştirilir."
      },
      {
        title: "Kenar ve Eğim Kontrolü",
        description: "Suyun doğru tahliyesi ve formun korunması için kenar bitişleri tamamlanır."
      }
    ],
    faq: [
      {
        question: "Uygulama öncesi zemin hazırlığı yapılıyor mu?",
        answer: "Evet, taşların çökmemesi ve suyun doğru yöne akması için detaylı bir zemin altyapı çalışması yürütülmektedir."
      }
    ]
  },
  {
    slug: "bordur-tasi",
    title: "Bordür Taşı",
    shortDescription: "Yol, çim ve peyzaj alanları arasında düzenli sınırlar oluşturmak için bordür taşı uygulamaları yapıyoruz.",
    description: "Peyzaj alanlarınızı belirginleştirmek ve farklı bölgeleri ayırmak için bordür taşı uygulamaları gerçekleştiriyoruz. Çim alanlarla toprak veya sert zemin ayrımlarında kullanılan bordürler, yaya ve araç yollarının kenar düzenlemesini sağlar ve alanlara temiz, bitmiş bir görünüm kazandırır.",
    seo: {
      title: "Bordür Taşı ve Sınır Düzenleme Uygulamaları | Royal Peyzaj",
      description: "Çim, toprak ve sert zeminleri düzenli bir şekilde ayırmak için bordür taşı ve sınır elemanı uygulamaları."
    },
    benefits: [
      "Farklı zemin türleri arasında net ayrım",
      "Peyzaj adalarının düzenli görünümü",
      "Yol kenarı hatlarının korunması",
      "Kilit taşı ve çim uygulamalarıyla uyumlu bütünlük"
    ],
    process: [
      {
        title: "Sınır Belirleme",
        description: "Peyzaj adaları ve yol kenarları için uygulanacak hatlar planlanır."
      },
      {
        title: "Hat Açımı",
        description: "Bordürlerin oturacağı kot ve kanal seviyeleri hazırlanır."
      },
      {
        title: "Yerleştirme",
        description: "Bordürler hat boyunca düzgün bir şekilde dizilir."
      },
      {
        title: "Sabitleme",
        description: "Zamanla kaymaması için bordür taşları altyapı ile sağlamlaştırılır."
      }
    ],
    faq: [
      {
        question: "Bordür taşı hangi alanlarda kullanılır?",
        answer: "Genellikle yaya yolları, çim sınırları, otopark kenarları ve peyzaj adalarını ayırmak için kullanılır."
      }
    ]
  }
];
