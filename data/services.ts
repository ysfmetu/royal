export interface ServiceBenefit {
  title: string;
  description: string;
}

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
  id: string; // Keep for backward compatibility with ServiceCard (it uses id as key)
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  heroImage: string;
  cardImage: string;
  image: string; // Keep for backward compatibility with ServiceCard
  imageAlt: string; // Keep for backward compatibility with ServiceCard
  href: string; // Keep for backward compatibility
  eyebrow: string;
  benefits: ServiceBenefit[];
  includedServices: string[];
  process: ServiceProcessStep[];
  faq: ServiceFAQ[];
  seo: ServiceSEO;
}

export const services: Service[] = [
  {
    id: "peyzaj-tasarim",
    slug: "peyzaj-tasarim-ve-uygulama",
    title: "Peyzaj Tasarım ve Uygulama",
    shortDescription:
      "Ankara'nın iklimine uygun, estetik ve uzun ömürlü peyzaj projeleri tasarlıyor ve uyguluyoruz.",
    description:
      "Bahçeniz, yaşam alanınızın açık havadaki uzantısıdır. Royal Peyzaj olarak, alanınızın potansiyelini en üst düzeye çıkaran, ihtiyaçlarınıza ve zevkinize uygun peyzaj tasarımları oluşturuyoruz.\n\nAnkara'nın karasal iklim şartlarını, toprak yapısını ve alanın güneş alma durumunu analiz ederek, yıl boyu estetik kalacak bitki ve yapısal elemanlar seçiyoruz. Konsept aşamasından uygulamanın tamamlanmasına kadar sürecin her adımını titizlikle yönetiyoruz.",
    heroImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
    cardImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
    image: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
    imageAlt: "Peyzaj tasarım planı ve uygulama çalışması",
    href: "/hizmetler/peyzaj-tasarim-ve-uygulama",
    eyebrow: "Tasarım & Uygulama",
    benefits: [
      {
        title: "Daha Planlı Kullanım",
        description: "Alanınızın her metrekaresini işlevsel ve estetik bir bütünlük içinde değerlendiriyoruz."
      },
      {
        title: "Ankara İklimine Uygunluk",
        description: "Yazın sıcağına ve kışın donlarına dayanıklı, doğru bitki türleri seçiyoruz."
      },
      {
        title: "Uzun Ömürlü Uygulama",
        description: "Doğru teknikler ve kaliteli malzemelerle yıllara meydan okuyan alanlar yaratıyoruz."
      }
    ],
    includedServices: [
      "Alan analizi",
      "İhtiyaçların belirlenmesi",
      "Konsept oluşturma",
      "Bitkisel tasarım",
      "Sert zemin planlaması",
      "Uygulama koordinasyonu"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Alanı yerinde inceler, topografya, yön ve toprak yapısını analiz ederiz."
      },
      {
        title: "Planlama",
        description: "Beklentilerinize uygun konsept tasarımı ve bitkisel yerleşim planını hazırlarız."
      },
      {
        title: "Uygulama",
        description: "Uzman ekibimizle projeyi zamanında ve eksiksiz bir şekilde hayata geçiririz."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Son kontrolleri yapar, bakım talimatlarıyla birlikte bahçenizi teslim ederiz."
      }
    ],
    faq: [
      {
        question: "Peyzaj tasarımı ne kadar sürüyor?",
        description: "Uygulama süresi, alanın büyüklüğüne, yapılacak sert zemin işlemlerine ve bitkilendirme yoğunluğuna göre değişiklik gösterir. Kesin süre keşif sonrası belirlenir."
      },
      {
        question: "Tasarımlarda Ankara iklimi nasıl dikkate alınıyor?",
        description: "Karasal iklimin sıcak yazlarına ve soğuk kışlarına dayanıklı, don riski düşük bitki türleri tercih edilerek sürdürülebilir bir bahçe oluşturulur."
      },
      {
        question: "Uygulama bittikten sonra bakım desteği veriyor musunuz?",
        description: "Evet, projenin sağlıklı gelişimini sürdürebilmesi için talep doğrultusunda düzenli bahçe bakımı hizmeti de sunmaktayız."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Peyzaj Tasarım ve Uygulama | Royal Peyzaj",
      description: "Ankara'da bahçenize özel peyzaj tasarımı ve profesyonel uygulama hizmetleri. İklime uygun, estetik ve sürdürülebilir bahçeler için Royal Peyzaj'a ulaşın."
    }
  },
  {
    id: "bahce-duzenleme",
    slug: "bahce-duzenleme",
    title: "Bahçe Düzenleme",
    shortDescription:
      "Mevsimlik çiçekler, çalılar ve ağaçlarla bahçenizi yaşayan bir alana dönüştürüyoruz.",
    description:
      "Mevcut bahçenizin yenilenmeye veya küçük dokunuşlarla canlandırılmaya ihtiyacı varsa, bahçe düzenleme hizmetimiz tam size göre. Toprak yapısının iyileştirilmesinden, doğru bitki seçimine kadar geniş bir yelpazede hizmet sunuyoruz.\n\nEskimiş alanları temizliyor, bitkilerin sağlıklı büyümesi için gerekli ortamı hazırlıyor ve alanınıza uygun mevsimlik çiçekler, çalılar ve ağaçlarla bahçenize yeni bir soluk getiriyoruz.",
    heroImage: "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    cardImage: "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    image: "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    imageAlt: "Profesyonel bahçe düzenleme çalışması",
    href: "/hizmetler/bahce-duzenleme",
    eyebrow: "Yenileme & Düzenleme",
    benefits: [
      {
        title: "Estetik Bütünlük",
        description: "Renk ve doku uyumuyla bahçenize görsel bir zenginlik katıyoruz."
      },
      {
        title: "Sağlıklı Bitki Gelişimi",
        description: "Toprak iyileştirme çalışmalarıyla bitkilerinizin güçlü kök salmasını sağlıyoruz."
      },
      {
        title: "Hızlı Dönüşüm",
        description: "Pratik müdahalelerle kısa sürede gözle görülür farklar yaratıyoruz."
      }
    ],
    includedServices: [
      "Alan temizliği ve hazırlık",
      "Toprak düzenleme",
      "Bitkilendirme",
      "Çim alan oluşturma",
      "Yürüyüş alanları",
      "Mevcut bahçenin yenilenmesi"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Mevcut bahçenin durumunu ve kurtarılabilecek bitkileri tespit ederiz."
      },
      {
        title: "Planlama",
        description: "Yapılacak müdahaleleri ve eklenecek yeni bitkileri belirleyip onayınıza sunarız."
      },
      {
        title: "Uygulama",
        description: "Temizlik, toprak işleme ve yeni bitkilerin dikimini gerçekleştiririz."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Alan temizliğini yapar, yeni düzenin bakım önerilerini paylaşırız."
      }
    ],
    faq: [
      {
        question: "Bahçe düzenlemesi için hangi mevsim uygundur?",
        description: "Ankara'da bahçe düzenlemesi için en uygun zamanlar genellikle ilkbahar başı ve sonbahar aylarıdır, ancak bazı işlemler yıl boyu yapılabilir."
      },
      {
        question: "Mevcut bitkilerim sökülmek zorunda mı?",
        description: "Hayır, sağlıklı ve tasarıma uyumlu mevcut bitkileriniz korunarak, gerekiyorsa budama ve bakım ile yeni düzene entegre edilir."
      },
      {
        question: "Düzenleme sonrası bitkiler hemen yeşerir mi?",
        description: "Kullanılan bitki türüne göre değişmekle birlikte, yetişkin bitkiler ve rulo çim kullanımı ile bahçeniz anında yeşil bir görünüme kavuşabilir."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Bahçe Düzenleme | Royal Peyzaj",
      description: "Ankara'da profesyonel bahçe düzenleme ve yenileme hizmeti. Bahçenizi mevsimlik çiçekler ve doğru bitkilerle canlandırmak için bizimle iletişime geçin."
    }
  },
  {
    id: "rulo-cim",
    slug: "rulo-cim-uygulamasi",
    title: "Rulo Çim Uygulaması",
    shortDescription:
      "Yüksek kaliteli rulo çim ile bahçenize anında yeşil ve bakımlı bir görünüm kazandırıyoruz.",
    description:
      "Tohumdan çim yetiştirmek uzun, zahmetli ve belirsizlikler içeren bir süreç olabilir. Rulo çim uygulamamız sayesinde bahçeniz aynı gün içinde yemyeşil, homojen ve kullanıma hazır bir görünüme kavuşur.\n\nAnkara'nın iklimine uygun, hastalıklara dirençli ve sık dokulu rulo çimler kullanıyoruz. Zemin hazırlığından başlayarak doğru tesviye, kaliteli toprak ilavesi ve profesyonel serim işlemleriyle uzun ömürlü çim alanlar yaratıyoruz.",
    heroImage: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
    cardImage: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
    image: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-1.jpeg",
    imageAlt: "Rulo çim serme ve uygulama çalışması",
    href: "/hizmetler/rulo-cim-uygulamasi",
    eyebrow: "Hızlı Yeşil Alan",
    benefits: [
      {
        title: "Anında Sonuç",
        description: "Aylarca beklemeye gerek kalmadan aynı gün içinde yemyeşil bir bahçeye sahip olursunuz."
      },
      {
        title: "Yabani Ot Direnci",
        description: "Sık dokusu sayesinde yabani otların çıkması tohum çime göre çok daha zordur."
      },
      {
        title: "Dengeli Görünüm",
        description: "Boşluksuz, homojen ve profesyonel üretim bir çim alan elde edersiniz."
      }
    ],
    includedServices: [
      "Zemin hazırlığı",
      "Toprak tesviyesi",
      "Rulo çim serimi",
      "İlk sulama",
      "Kenar düzenlemeleri",
      "Bakım bilgilendirmesi"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Mevcut toprağın yapısını ve alanın güneşlenme durumunu kontrol ederiz."
      },
      {
        title: "Planlama",
        description: "Gerekli rulo çim miktarını ve kullanılacak toprak takviyesini belirleriz."
      },
      {
        title: "Uygulama",
        description: "Eski yüzeyi temizler, toprağı işler, tesviye eder ve rulo çimleri nizami şekilde sereriz."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Silindirleme ve can suyunu verir, ilk biçim ve sulama periyotları hakkında bilgi veririz."
      }
    ],
    faq: [
      {
        question: "Rulo çim uygulandıktan ne zaman sonra üzerine basılabilir?",
        description: "Çimlerin kök salması için uygulamanın ardından ortalama 10-15 gün boyunca üzerine yoğun basılmamasını tavsiye ediyoruz."
      },
      {
        question: "Rulo çim hangi mevsimde yapılır?",
        description: "Aşırı sıcak ve aşırı don olan dönemler haricinde, ilkbahar, sonbahar ve uygun yaz aylarında yapılabilir."
      },
      {
        question: "Mevcut çimimin üzerine rulo çim serilir mi?",
        description: "Hayır. Sağlıklı bir köklenme için mevcut bozuk çim tabakası tamamen kazınmalı ve toprak temizlenerek işlenmelidir."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Rulo Çim Uygulaması | Royal Peyzaj",
      description: "Ankara'da garantili ve profesyonel rulo çim serimi. Bahçenize anında yemyeşil bir görünüm kazandırmak için Royal Peyzaj rulo çim hizmetini inceleyin."
    }
  },
  {
    id: "sulama-sistemleri",
    slug: "otomatik-sulama-sistemleri",
    title: "Otomatik Sulama Sistemleri",
    shortDescription:
      "Akıllı zamanlayıcılı damlama ve fiskiye sistemleriyle bahçenizin sulanmasını otomatize ediyoruz.",
    description:
      "Bitkilerinizin sağlığını korumanın ve su tasarrufu sağlamanın en etkili yolu otomatik sulama sistemleridir. Doğru planlanmamış bir sulama, hem su israfına hem de bitkilerin çürümesine veya kurumasına yol açabilir.\n\nBahçenizdeki çim alanlar için pop-up sprinkler (fiskiye), çalı ve ağaç grupları için damla sulama sistemleri tasarlıyoruz. Akıllı kontrol üniteleri sayesinde, siz tatildeyken bile bahçeniz ihtiyacı olan suyu doğru zamanda ve doğru miktarda alır.",
    heroImage: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-8.jpeg",
    cardImage: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-8.jpeg",
    image: "/images/projects/cankaya-villa-bahcesi/cankaya-villa-bahcesi-8.jpeg",
    imageAlt: "Otomatik sulama sistemi fiskiye çalışması",
    href: "/hizmetler/otomatik-sulama-sistemleri",
    eyebrow: "Akıllı & Verimli",
    benefits: [
      {
        title: "Su Verimliliği",
        description: "İhtiyaç duyulan suyu hedefli olarak verir, gereksiz su tüketimini engelleriz."
      },
      {
        title: "Kolay Bakım",
        description: "Hortum çekme ve elle sulama zahmetinden kurtulur, zamandan tasarruf edersiniz."
      },
      {
        title: "Sağlıklı Bitkiler",
        description: "Düzenli ve homojen sulama sayesinde bitkileriniz strese girmez ve sağlıklı gelişir."
      }
    ],
    includedServices: [
      "Alan ve su kaynağı incelemesi",
      "Sulama zonlarının planlanması",
      "Borulama",
      "Sprinkler veya damlama sistemi",
      "Kontrol ünitesi kurulumu",
      "Sistem kontrolü"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Mevcut su basıncını, debisini ölçer ve bitki gruplarının su ihtiyaçlarını analiz ederiz."
      },
      {
        title: "Planlama",
        description: "Uygun boru çaplarını, zonları (bölgeleri) ve kullanılacak başlıkları içeren bir sulama projesi çizeriz."
      },
      {
        title: "Uygulama",
        description: "Minimum tahribatla kanal kazar, boru ve başlıkların montajını yapar, sistemi gömeriz."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Sistemi test eder, açı ayarlarını yapar ve kontrol ünitesinin kullanımını size gösteririz."
      }
    ],
    faq: [
      {
        question: "Otomatik sulama sistemi kurulurken bahçem çok bozulur mu?",
        description: "Mevcut çim alanlarda kanal açma işlemi çimi kalıp halinde kaldırarak yapılır ve işlem bittiğinde yerine oturtulur. Birkaç hafta içinde eski görünümüne kavuşur."
      },
      {
        question: "Sistem kışın donar mı?",
        description: "Kış mevsimi öncesinde sistemin suyu tahliye edilmelidir. Ankara'nın soğuk kış şartlarında boruların zarar görmemesi için kışlık bakım (su boşaltma) önemlidir."
      },
      {
        question: "Kontrol paneli elektrik kesintisinde ayarlarını kaybeder mi?",
        description: "Modern kontrol ünitelerinde elektrik kesintilerinde programı hafızada tutan yedek pil sistemleri bulunmaktadır."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Otomatik Sulama Sistemleri | Royal Peyzaj",
      description: "Ankara'da bahçeniz için akıllı ve verimli otomatik sulama sistemleri kurulumu. Damlama ve sprinkler sistemleriyle su tasarrufu sağlayın."
    }
  },
  {
    id: "bahce-bakimi",
    slug: "bahce-bakimi",
    title: "Bahçe Bakımı",
    shortDescription:
      "Budama, gübreleme, ilaçlama ve mevsimlik bakım hizmetleriyle bahçenizi her zaman canlı tutuyoruz.",
    description:
      "Peyzaj uygulaması tamamlanmış bir bahçenin güzelliğini koruması için düzenli ve doğru bakıma ihtiyacı vardır. Bitkiler canlı organizmalardır ve mevsimsel döngülere, hastalıklara ve besin ihtiyaçlarına profesyonel bir gözle müdahale edilmesi gerekir.\n\nRoyal Peyzaj olarak, çim biçiminden şekil budamasına, mevsimsel gübrelemeden hastalık ve zararlılarla mücadeleye kadar kapsamlı bahçe bakım hizmetleri sunuyoruz. İster tek seferlik ağır bakım, ister düzenli periyodik bakım olsun, bahçenizin her daim sağlıklı görünmesini sağlıyoruz.",
    heroImage: "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
    cardImage: "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
    image: "/images/projects/cankaya-yuruyus-yolu-bakim/cankaya-yuruyus-yolu-bakim-1.jpeg",
    imageAlt: "Profesyonel bahçe bakım ve budama çalışması",
    href: "/hizmetler/bahce-bakimi",
    eyebrow: "Periyodik & Tek Seferlik",
    benefits: [
      {
        title: "Sürekli Canlılık",
        description: "Doğru zamanda yapılan müdahalelerle bitkileriniz dört mevsim formunu korur."
      },
      {
        title: "Erken Teşhis",
        description: "Hastalık ve zararlıları erkenden tespit edip, bahçeye yayılmadan önlüyoruz."
      },
      {
        title: "Zaman Tasarrufu",
        description: "Zahmetli bakım işlerini profesyonellere bırakıp bahçenizin keyfini çıkarırsınız."
      }
    ],
    includedServices: [
      "Çim biçme",
      "Budama",
      "Yabani ot temizliği",
      "Gübreleme",
      "Mevsimsel bakım",
      "Sulama sistemi kontrolü"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Bahçenizin güncel sağlık durumunu, hastalıkları ve besin eksikliklerini tespit ederiz."
      },
      {
        title: "Planlama",
        description: "Aylık, haftalık veya tek seferlik bakım planı ve kullanılacak gübre/ilaç takvimini oluştururuz."
      },
      {
        title: "Uygulama",
        description: "Biçme, form budaması, yabani ot temizliği ve gerekli ilaçlama işlemlerini uzman ekibimizle uygularız."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Çıkan organik atıkları temizler, bahçeyi düzenli ve ferah bir şekilde size bırakırız."
      }
    ],
    faq: [
      {
        question: "Periyodik bahçe bakımı ne sıklıkla yapılmalıdır?",
        description: "Genellikle bahar ve yaz aylarında çimlerin hızlı büyümesi sebebiyle haftada bir veya on beş günde bir, kış aylarında ise daha seyrek bakım önerilir."
      },
      {
        question: "İlaçlama ve gübreleme hizmetiniz var mı?",
        description: "Evet, bitkilerinizin ihtiyacı olan organik ve inorganik gübrelemeleri yapıyor, olası hastalıklara karşı önleyici veya tedavi edici zirai ilaçlama uyguluyoruz."
      },
      {
        question: "Tek seferlik bahar temizliği yapıyor musunuz?",
        description: "Evet, kıştan çıkan bahçenizin yaza hazırlanması (ağır budama, havalandırma, genel temizlik) için tek seferlik ağır bakım hizmeti veriyoruz."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Bahçe Bakımı | Royal Peyzaj",
      description: "Ankara'da profesyonel periyodik bahçe bakımı, çim biçme, budama ve ilaçlama hizmetleri. Bahçenizin her mevsim canlı kalması için bizi arayın."
    }
  },
  {
    id: "sert-zemin",
    slug: "sert-zemin-ve-dogal-tas",
    title: "Sert Zemin ve Doğal Taş",
    shortDescription:
      "Travertin, andezit ve doğal taşlarla estetik teraslar, yollar ve oturma alanları tasarlıyoruz.",
    description:
      "Sert zemin uygulamaları, bir bahçenin iskeletini oluşturur. Yürüyüş yolları, teraslar, istinat duvarları ve otopark alanları hem fonksiyonel olmalı hem de peyzajın yeşil dokusuyla görsel bir uyum içinde kalmalıdır.\n\nRoyal Peyzaj olarak Ankara'nın iklim şartlarına dayanıklı travertin, andezit, bazalt, kayrak gibi doğal taşlar ve beton parke ürünleriyle uzun ömürlü zemin uygulamaları gerçekleştiriyoruz. Zemin hazırlığı ve altyapı çalışmalarına verdiğimiz önem sayesinde çökme veya su birikmesi gibi sorunların önüne geçiyoruz.",
    heroImage: "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
    cardImage: "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
    image: "/images/projects/cankaya-dis-cephe-kilit-tasi/cankaya-dis-cephe-kilit-tasi-1.jpeg",
    imageAlt: "Doğal taş döşeme ve sert zemin uygulaması",
    href: "/hizmetler/sert-zemin-ve-dogal-tas",
    eyebrow: "Altyapı & Taş İşçiliği",
    benefits: [
      {
        title: "Dayanıklılık",
        description: "Doğru altyapı ve kaliteli taş seçimi ile dona, çökmeye ve aşınmaya karşı dirençli alanlar."
      },
      {
        title: "Mimari Uyum",
        description: "Evinizin ve bahçenizin mimari çizgisine uygun, değer katan tasarımlar."
      },
      {
        title: "Kullanım Kolaylığı",
        description: "Çamurdan ve tozdan arınmış, dört mevsim rahatça kullanabileceğiniz temiz yürüyüş yolları."
      }
    ],
    includedServices: [
      "Yürüyüş yolları",
      "Bahçe bordürleri",
      "Doğal taş uygulamaları",
      "Oturma alanları",
      "Zemin hazırlığı",
      "Peyzajla uyumlu geçiş alanları"
    ],
    process: [
      {
        title: "İnceleme",
        description: "Alanın eğimini, drenaj ihtiyaçlarını ve kullanım yoğunluğunu analiz ederiz."
      },
      {
        title: "Planlama",
        description: "Ev mimarisine uygun malzeme seçimi yapar ve kotlandırma projesi hazırlarız."
      },
      {
        title: "Uygulama",
        description: "Gerekli hafriyatı yapar, sağlam bir altyapı (mıcır, beton vb.) oluşturur ve taş kaplamasını ustalıkla döşeriz."
      },
      {
        title: "Kontrol ve Teslim",
        description: "Derz işlemlerini tamamlar, eğim ve su tahliyesini test ederek alanı kullanıma açarız."
      }
    ],
    faq: [
      {
        question: "Zeminlerde çökme olur mu?",
        description: "Uygulamalarımızda zemin sıkıştırma ve uygun altyapı (beton veya mıcır yastık) yapıldığı için, normal şartlarda çökme yaşanmaz."
      },
      {
        question: "Ankara'da kışın doğal taşlar çatlar mı?",
        description: "Don dayanımı yüksek (örneğin bazalt, andezit, granit gibi) taşlar seçilerek ve doğru derz dolgusu kullanılarak çatlama riski minimuma indirilir."
      },
      {
        question: "Sert zemin üzerine araç park edilebilir mi?",
        description: "Eğer alan araç trafiği için planlanmışsa, altyapısı ve seçilen malzemenin kalınlığı araç yükünü taşıyacak standartlarda özel olarak projelendirilir."
      }
    ].map(f => ({ question: f.question, answer: f.description })),
    seo: {
      title: "Ankara Sert Zemin ve Doğal Taş Uygulamaları | Royal Peyzaj",
      description: "Ankara'da bahçe yürüyüş yolları, teras ve doğal taş zemin kaplama uygulamaları. Dayanıklı ve estetik sert zemin çözümleri için detayları inceleyin."
    }
  }
];
