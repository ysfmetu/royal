export type ArticleCategory =
  | "Bahçe Planlama"
  | "Çim ve Toprak"
  | "Sulama"
  | "Bahçe Bakımı"
  | "Peyzaj Bütçesi";

export type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  heroImage: string;
  thumbnailImage: string;
  imageAlt: string;
  readingTime: number; // in minutes
  publishedAt: string; // ISO string
  sections: ArticleSection[];
  relatedServiceSlugs: string[];
  relatedArticleSlugs: string[];
  faq: {
    question: string;
    answer: string;
  }[];
  seo: {
    title: string;
    description: string;
  };
};

export const articles: Article[] = [
  {
    slug: "ankara-iklimine-uygun-bahce-planlama",
    title: "Ankara İklimine Uygun Bahçe Nasıl Planlanır?",
    excerpt: "Ankara'nın sert karasal iklim koşullarında estetik ve dayanıklı bir peyzaj planlaması yaparken dikkat edilmesi gereken temel faktörler.",
    category: "Bahçe Planlama",
    heroImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg",
    thumbnailImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-1.jpeg",
    imageAlt: "Ankara'ya uygun bitkisel ve yapısal peyzaj tasarımı",
    readingTime: 6,
    publishedAt: "2024-03-15T09:00:00Z",
    seo: {
      title: "Ankara İklimine Uygun Bahçe Planlama | Royal Peyzaj",
      description: "Ankara'nın karasal ikliminde dayanıklı ve estetik bahçe planlaması yaparken güneş, toprak, bitki seçimi ve su ihtiyacını nasıl dengeleyeceğinizi keşfedin.",
    },
    sections: [
      {
        id: "karasal-iklim-etkisi",
        heading: "Ankara'nın Karasal İkliminin Bahçe Üzerindeki Etkisi",
        paragraphs: [
          "Ankara'nın iklimi, yazları sıcak ve kurak, kışları ise soğuk ve donlu geçmesiyle bilinir. Gündüz ile gece arasındaki yüksek sıcaklık farkları, bitkilerin adaptasyon sürecini zorlayabilir.",
          "Bu nedenle hazır kalıp tasarımlar yerine bölgenin koşullarına tam uyum sağlayan ve ekstrem sıcaklıklara dayanıklı bitki türlerinin seçilmesi, bahçenizin uzun ömürlü olması için ilk ve en önemli adımdır."
        ]
      },
      {
        id: "gunes-golge-analizi",
        heading: "Güneş ve Gölge Analizi",
        paragraphs: [
          "Bahçenizin hangi saatlerde güneş aldığını bilmek, doğru bitkiyi doğru yere dikmenin temel kuralıdır. Ankara güneşinin yaz aylarındaki yoğunluğu bazı hassas bitkilerde yanıklara neden olabilirken, kışın sürekli gölgede kalan alanlarda don riski daha yüksektir."
        ],
        bullets: [
          "Tam güneş alan bölgelere kuraklığa dayanıklı türler,",
          "Yarı gölge veya tam gölge alanlara ise neme daha az ihtiyaç duyan, soğuğa dirençli türler konumlandırılmalıdır."
        ]
      },
      {
        id: "toprak-yapisi",
        heading: "Toprak Yapısının Değerlendirilmesi",
        paragraphs: [
          "Ankara'nın birçok bölgesinde (Özellikle İncek, Çayyolu, Gölbaşı hatlarında) toprak killi ve ağır bir yapıya sahip olabilir. Ağır killi topraklar suyun süzülmesini (drenaj) zorlaştırır ve bitki köklerinin çürümesine zemin hazırlayabilir.",
          "Peyzaj uygulamasına başlamadan önce mevcut toprağın ıslah edilmesi, organik madde yönünden zenginleştirilmesi ve gerekirse drenaj hatlarının oluşturulması gereklidir."
        ]
      },
      {
        id: "bitki-secimi",
        heading: "Bitki Seçiminde Dayanıklılık ve Bakım İhtiyacı",
        paragraphs: [
          "Tasarımda kullanılacak bitkilerin görsel uyumunun yanı sıra Ankara iklimine olan fizyolojik dayanımları asıl belirleyicidir. Mikroklima, toprak özellikleri, bahçenin rakımı ve rüzgar koridoru durumu seçilecek bitkileri doğrudan etkiler."
        ],
        note: "Not: Listelenen bitkiler genel bir örnektir. Bahçenizin mikroklima koşullarına (örneğin göl kenarı nemliliğine veya tepe rüzgarlarına) göre uygun türler peyzaj uzmanlarınca belirlenmelidir."
      },
      {
        id: "yapisal-alan-dengesi",
        heading: "Bitkisel ve Yapısal Alan Dengesi",
        paragraphs: [
          "Bir bahçenin tamamını çim ve bitkilerle kaplamak hem su tüketimini artırır hem de bakım maliyetini yükseltir. Yürüyüş yolları, verandalar, ateş çukurları ve doğal taş zeminlerle oluşturulan yapısal alanlar, bahçenin işlevselliğini artırırken yeşil alanların görsel etkisini de güçlendirir."
        ]
      },
      {
        id: "uzun-vadeli-plan",
        heading: "Uzun Vadeli Bakım Planı",
        paragraphs: [
          "İyi planlanmış bir bahçe sadece kurulduğu gün değil, yıllar geçtikçe daha da güzelleşir. Büyüyecek ağaçların taç mesafelerini hesaplamak, çim alanların bakım gereksinimlerini optimize etmek ve bitkilerin birbiriyle rekabet etmeyeceği bir yerleşim sağlamak uzmanlık gerektirir."
        ]
      }
    ],
    relatedServiceSlugs: ["peyzaj-tasarim-ve-uygulama", "bahce-duzenleme", "otomatik-sulama-sistemleri"],
    relatedArticleSlugs: ["mevsimlere-gore-bahce-bakimi", "peyzaj-maliyetini-etkileyen-faktorler"],
    faq: [
      {
        question: "Ankara'da bahçe planlaması için en uygun mevsim hangisidir?",
        answer: "Tasarım ve projelendirme yılın her dönemi yapılabilir. Ancak bitkisel uygulama (dikim) ve çim serimi için ilkbahar ayları (Mart-Nisan) ile sonbahar ayları (Eylül-Ekim), bitkilerin kök gelişimi ve adaptasyonu açısından en ideal zamanlardır."
      },
      {
        question: "Bahçem rüzgarlı bir tepe konumunda, ne tür bitkiler seçmeliyim?",
        answer: "Rüzgar koridorunda yer alan bahçelerde, öncelikle rüzgar kıran görevi görecek yoğun dokulu ve dayanıklı iğne yapraklı ağaçlarla bir sınır oluşturulması faydalıdır. Kesin tür seçimi alanın detaylı keşfi sonrasında belirlenmelidir."
      },
      {
        question: "Sadece tasarım hizmeti alabilir miyim?",
        answer: "Evet, bahçenizin ihtiyaçlarını belirlemek ve nasıl bir yol haritası izleyeceğinizi görmek için Royal Peyzaj'dan profesyonel tasarım ve projelendirme desteği alabilirsiniz."
      }
    ]
  },
  {
    slug: "rulo-cim-uygulamasi-oncesi-ve-sonrasi",
    title: "Rulo Çim Uygulaması Öncesinde ve Sonrasında Nelere Dikkat Edilmeli?",
    excerpt: "Sağlıklı, yeşil ve uzun ömürlü bir çim alan oluşturmak için rulo çim serimi öncesi toprak hazırlığından, serim sonrası ilk sulama ve bakıma kadar kritik adımlar.",
    category: "Çim ve Toprak",
    heroImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
    thumbnailImage: "/images/projects/cankaya-bahce-yenileme/cankaya-bahce-yenileme-2.jpeg",
    imageAlt: "Rulo çim uygulaması ve zemin hazırlığı",
    readingTime: 5,
    publishedAt: "2024-03-25T10:30:00Z",
    seo: {
      title: "Rulo Çim Öncesi ve Sonrası | Royal Peyzaj",
      description: "Ankara'da rulo çim uygulaması yaparken toprak hazırlığı, tesviye, sulama altyapısı ve serim sonrası ilk bakımın nasıl yapılması gerektiğini öğrenin.",
    },
    sections: [
      {
        id: "zemin-temizligi",
        heading: "Mevcut Zeminin Temizlenmesi",
        paragraphs: [
          "Rulo çim seriminden önce alanın eski otlardan, inşaat atıklarından, taşlardan ve yabani köklerden tamamen arındırılması şarttır. Zemin temizliği ne kadar iyi yapılırsa, çim kökleri o kadar sağlıklı tutunur."
        ]
      },
      {
        id: "toprak-drenaj",
        heading: "Toprak ve Drenaj Kontrolü",
        paragraphs: [
          "Çim bitkisi suyu sever ancak kök bölgesinde göllenen su hastalıklara ve çürümeye yol açar. Alanın mevcut toprağı analiz edilmeli, gerekiyorsa elenmiş bahçe toprağı, mil ve torf ile zenginleştirilmelidir. Drenaj sorunu olan alanlarda yüzey eğimleri doğru ayarlanmalı, gerekliyse yer altı drenaj hatları döşenmelidir."
        ]
      },
      {
        id: "tesviye-islemi",
        heading: "Tesviye",
        paragraphs: [
          "Rulo çim serimi öncesinde yüzeyin mümkün olduğunca pürüzsüz hale getirilmesi (tesviye) gerekir. Tesviye edilmemiş yüzeyler, hem estetik olarak dalgalı bir görüntü yaratır hem de biçim (kesim) sırasında çimlerin zarar görmesine neden olur."
        ]
      },
      {
        id: "sulama-altyapisi",
        heading: "Sulama Altyapısının Uygulamadan Önce Değerlendirilmesi",
        paragraphs: [
          "Rulo çim serildikten sonra kazı işlemi yapmak kökleri geri dönülmez şekilde zedeler. Bu nedenle otomatik sulama sistemi ve elektrik/aydınlatma hatlarının tüm altyapı işleri çim uygulamasından önce tamamlanmış olmalıdır."
        ]
      },
      {
        id: "serim-sureci",
        heading: "Serim Süreci ve İlk Sulama",
        paragraphs: [
          "Çim ruloları sahaya ulaştıktan sonra bekletilmeden (özellikle sıcak günlerde gölgede tutularak en kısa sürede) serilmelidir. Rulolar boşluk bırakmayacak şekilde birleştirilmeli ve serim işlemi biter bitmez silindir çekilerek köklerin toprakla teması sağlanmalıdır."
        ],
        bullets: [
          "İlk sulama bol miktarda ve serim işleminin hemen ardından yapılmalıdır.",
          "Çimin toprağa tutunması (kök salması) için ilk hafta boyunca toprağın sürekli nemli tutulması hayati önem taşır."
        ]
      },
      {
        id: "ilk-bicim",
        heading: "İlk Biçim ve Kullanım Konusunda Dikkat Edilmesi Gerekenler",
        paragraphs: [
          "Serilen çim kök salmadan üzerinde yoğun yürüyüş yapılmamalıdır. Çimlerin boyu yaklaşık 8-10 cm'ye ulaştığında ve kökler toprağı tuttuğunda (elle hafifçe çekildiğinde zeminden ayrılmıyorsa) ilk biçim işlemi yapılabilir.",
          "İlk biçimde çimlerin üçte birinden fazlası kesilmemelidir. Aksi takdirde bitki strese girerek sararabilir."
        ],
        note: "Not: Ankara'nın mevsimsel sıcaklıklarına göre çimin köklenme süresi değişebilir. Özellikle sıcak yaz aylarında serilen çimin bakım hassasiyeti çok daha yüksektir."
      }
    ],
    relatedServiceSlugs: ["rulo-cim-uygulamasi", "otomatik-sulama-sistemleri", "bahce-bakimi"],
    relatedArticleSlugs: ["otomatik-sulama-sistemi-nasil-planlanir", "mevsimlere-gore-bahce-bakimi"],
    faq: [
      {
        question: "Rulo çim üzerine ne zaman basılabilir?",
        answer: "Uygulamayı takip eden ilk 10-14 gün boyunca çimlerin köklenmesi için üzerine zorunlu kalmadıkça basılmaması veya üzerinde yoğun aktivite yapılmaması önerilir."
      },
      {
        question: "Çimlerim ilk serildiğinde sararmalar oldu, bu normal mi?",
        answer: "Ruloların kesilmesi, taşınması ve yeni toprağa adaptasyonu bitki için stresli bir süreçtir. İlk birkaç gün hafif sararmalar görülebilir; ancak düzenli ve doğru sulama ile kısa sürede yeşil dokusuna kavuşacaktır. Yaygın kuruma durumunda mutlaka profesyonel destek alınız."
      },
      {
        question: "Suni çim ile rulo çim arasındaki fark nedir?",
        answer: "Rulo çim, doğal ve canlı bir bitkidir; serinletici etkisi vardır ve bakım (sulama, gübreleme, biçim) gerektirir. Suni çim ise plastik bazlı sentetik bir zemin kaplamasıdır, bakım gerektirmez ancak doğallıktan uzaktır ve sıcak havalarda ısınabilir."
      }
    ]
  },
  {
    slug: "otomatik-sulama-sistemi-nasil-planlanir",
    title: "Bahçe İçin Otomatik Sulama Sistemi Nasıl Planlanır?",
    excerpt: "Gereksiz su tüketimini önleyip bitkilerinizin ihtiyaç duyduğu suyu doğru zamanda almasını sağlayan sulama sistemi altyapısının planlanması.",
    category: "Sulama",
    heroImage: "/images/services/sulama-hero.jpg",
    thumbnailImage: "/images/services/sulama-hero.jpg",
    imageAlt: "Bahçede çalışan sprinkler (yağmurlama) sulama sistemi",
    readingTime: 4,
    publishedAt: "2024-04-10T14:15:00Z",
    seo: {
      title: "Otomatik Sulama Sistemi Planlama | Royal Peyzaj",
      description: "Bahçenizdeki bitkilerin su ihtiyacını karşılarken tasarruf sağlayan otomatik sulama, damlama ve yağmurlama sistemlerinin nasıl planlandığını inceleyin.",
    },
    sections: [
      {
        id: "alan-ve-su-kaynagi",
        heading: "Alan ve Su Kaynağı Değerlendirmesi",
        paragraphs: [
          "Sulama planlamasının ilk adımı bahçenin fiziksel özelliklerini, mevcut su kaynağını ve şebeke basıncını analiz etmektir. Su kaynağının yetersiz olduğu durumlarda su depoları ve hidrofor sistemleri projeye dâhil edilmelidir."
        ]
      },
      {
        id: "sulama-zonlari",
        heading: "Bitki Gruplarının Farklı Su İhtiyaçları ve Sulama Zonları",
        paragraphs: [
          "Çim alanlar, çalılar, mevsimlik çiçekler ve büyük ağaçların su ihtiyaçları birbirinden farklıdır. Tüm bahçeyi aynı anda ve aynı süreyle sulamak, bazı bitkilerin çürümesine, bazılarının ise kurumasına yol açar.",
          "Bu nedenle bahçe, bitki türlerine ve güneş/gölge durumuna göre farklı bölgelere (zonlara) ayrılır. Her zon, kontrol ünitesi üzerinden ayrı zamanlarda ve sürelerde çalıştırılır."
        ]
      },
      {
        id: "damlama-ve-yagmurlama",
        heading: "Damlama ve Yağmurlama Yöntemlerinin Kullanım Alanları",
        paragraphs: [
          "Farklı bitki grupları için farklı sulama başlıkları (sprinkler ve damlatıcılar) kullanılır:"
        ],
        bullets: [
          "Yağmurlama Sistemleri (Sprink/Rotor): Geniş çim alanların yüzeyden eşit miktarda sulanması için kullanılır.",
          "Damlama Sulama: Ağaç ve çalı dipleri ile bitki tarhlarında suyun doğrudan kök bölgesine, minimum buharlaşmayla verilmesini sağlar."
        ]
      },
      {
        id: "kontrol-unitesi",
        heading: "Kontrol Ünitesi ve Mevsimsel Ayarlar",
        paragraphs: [
          "Sistemin beyni olan kontrol ünitesi (timer), vanaların ne zaman açılıp kapanacağını belirler. İyi bir planlama, yağmur sensörlerinin de sisteme dâhil edilerek yağışlı günlerde gereksiz sulamanın (ve su israfının) engellenmesini sağlar.",
          "Uygun planlama ve modern sensör kullanımı, suyun daha kontrollü kullanılmasına yardımcı olabilir."
        ]
      },
      {
        id: "periyodik-kontrol",
        heading: "Periyodik Sistem Kontrolü",
        paragraphs: [
          "Otomatik sistemler kendi kendine çalışsa da tıkanan damlatıcılar, yönü bozulan sprinklerler veya filtre kirlilikleri düzenli olarak kontrol edilmelidir. Kışa girmeden önce ise sistemin içindeki suyun boşaltılması (kışa hazırlık), donma kaynaklı boru patlamalarını önlemek adına mecburidir."
        ]
      }
    ],
    relatedServiceSlugs: ["otomatik-sulama-sistemleri", "peyzaj-tasarim-ve-uygulama", "bahce-bakimi"],
    relatedArticleSlugs: ["ankara-iklimine-uygun-bahce-planlama", "rulo-cim-uygulamasi-oncesi-ve-sonrasi"],
    faq: [
      {
        question: "Otomatik sulama sistemi ne kadar su tasarrufu sağlar?",
        answer: "Tasarruf oranı mevcut sulama alışkanlıklarınıza ve bahçenizin yapısına göre değişir. Ancak suyun doğru saatte, doğru miktarda ve bitkinin doğrudan köküne verilmesi, manuel sulamadaki dengesiz kullanımların ve buharlaşma kayıplarının önüne geçilmesine yardımcı olur."
      },
      {
        question: "Mevcut bahçeme sonradan otomatik sulama yapılabilir mi?",
        answer: "Evet yapılabilir. Ancak boru hatlarının döşenmesi için toprakta kazı yapılması gerekeceğinden, mevcut çim ve bitkilerde lokal tahribatlar oluşabilir. İşlem sonrası bozulan alanların onarımı mümkündür."
      },
      {
        question: "Sulama sistemi kışın çalıştırılmalı mı?",
        answer: "Ankara'da kış aylarında sulama sistemleri kapalı konuma getirilmeli ve hatlar içerisindeki su boşaltılarak (kışlık bakım) sistem dona karşı emniyete alınmalıdır."
      }
    ]
  },
  {
    slug: "mevsimlere-gore-bahce-bakimi",
    title: "Ankara'da Mevsimlere Göre Bahçe Bakımı Rehberi",
    excerpt: "Sert sıcaklık değişimlerinin yaşandığı Ankara'da, bahçenizin yıl boyu sağlıklı kalması için mevsimlere göre yapılması gereken periyodik bakımlar.",
    category: "Bahçe Bakımı",
    heroImage: "/images/services/bakim.jpg",
    thumbnailImage: "/images/services/bakim.jpg",
    imageAlt: "Mevsimsel bahçe bakım işlemleri",
    readingTime: 6,
    publishedAt: "2024-05-02T11:20:00Z",
    seo: {
      title: "Ankara Mevsimsel Bahçe Bakımı | Royal Peyzaj",
      description: "Ankara ikliminde bahçe bakımının püf noktaları. İlkbahar hazırlığı, yaz sulaması, sonbahar temizliği ve kış donlarından korunma yöntemleri.",
    },
    sections: [
      {
        id: "ilkbahar-hazirlik",
        heading: "İlkbahar Kontrolü ve Hazırlık",
        paragraphs: [
          "Doğanın uyandığı ilkbahar ayları (Mart-Nisan), bahçenin yoğun bakıma ihtiyaç duyduğu dönemdir. Kış donlarının etkilerinin temizlenmesi, çim alanların havalandırılması (vertikut), yavaş salınımlı bahar gübrelemesi ve uykuda olan ağaçların form budamaları bu dönemde yapılır.",
          "Ayrıca, sulama sistemi test edilerek kış boyu kapalı olan tesisat devreye alınır."
        ]
      },
      {
        id: "yaz-sulamasi",
        heading: "Yaz Sulaması ve Sıcaklık Stresi",
        paragraphs: [
          "Ankara'nın kurak yaz aylarında bitkilerin maruz kaldığı sıcaklık stresini en aza indirmek için sulama programları düzenlenmelidir. Sulamanın sabahın erken saatlerinde veya akşam geç saatlerde yapılması buharlaşmayı azaltır.",
          "Yaz aylarında çimler düzenli aralıklarla biçilmeli, çok kısa kesilerek köklerin güneşten kavrulması önlenmelidir. Hastalık ve zararlı böcek kontrolleri sıklaştırılarak gerektiğinde yetkili profesyonellerce müdahale edilmelidir."
        ],
        note: "Zararlı böcek ve mantar vakalarında kulaktan dolma bilgilerle kimyasal veya ilaçlama yapılmamalıdır. Yanlış ilaç kullanımı bitkileri kurutabilir ve toprağı zehirleyebilir."
      },
      {
        id: "sonbahar-temizligi",
        heading: "Sonbahar Temizliği ve Kış Hazırlığı",
        paragraphs: [
          "Sonbahar, kışa girerken bahçenin bağışıklığını güçlendirme mevsimidir. Dökülen yaprakların toplanması mantar oluşumunu engeller. Kış gübresi (genellikle fosfor ve potasyum ağırlıklı) verilerek köklerin kışa dayanımı artırılır."
        ]
      },
      {
        id: "kis-donemi",
        heading: "Kış Döneminde Don ve Fiziksel Koruma",
        paragraphs: [
          "Kış mevsiminde bitkiler uyku (dormansi) halindedir. Ancak Ankara'nın şiddetli donlarından etkilenmeye açık hassas türlerin (örn. bazı palmiye türleri veya Akdeniz bitkileri) kök çevrelerinin malçlanması veya bitkinin fiziken örtülerek korunması gerekebilir.",
          "Ayrıca aşırı kar yağışlarında, dalların kar yüküyle kırılmasını önlemek için biriken karlar nazikçe silkelenmelidir."
        ]
      },
      {
        id: "bakim-sikligi",
        heading: "Bakım Sıklığını Etkileyen Faktörler",
        paragraphs: [
          "Bahçenizin büyüklüğü, içerdiği bitki çeşitliliği, çim alanın metrekare oranı ve kişisel kullanım alışkanlıklarınız periyodik bakım sıklığını belirler. Profesyonel peyzaj bakımında süreç, alanın ihtiyaç duyduğu özel takvime göre yapılandırılır."
        ]
      }
    ],
    relatedServiceSlugs: ["bahce-bakimi", "bahce-duzenleme", "otomatik-sulama-sistemleri"],
    relatedArticleSlugs: ["ankara-iklimine-uygun-bahce-planlama", "peyzaj-maliyetini-etkileyen-faktorler"],
    faq: [
      {
        question: "Çim alanımı yazın ne sıklıkla biçmeliyim?",
        answer: "Çimin uzama hızına, sulama miktarına ve hava şartlarına bağlı olarak yaz aylarında haftada ortalama 1 veya 2 kez biçilmesi idealdir. Çimin uzunluğu çok uzamadan (1/3 kuralına uyarak) kesilmesi kök sağlığını korur."
      },
      {
        question: "Kışın bahçemde neden budama yapılmalı?",
        answer: "Kış budaması, bitkinin uyku döneminde yapıldığı için bitkiyi strese sokmaz. Ölü, hastalıklı veya zayıf dalların çıkarılması; baharda ağaç veya çalının çok daha güçlü, dengeli ve sağlıklı uyanmasını sağlar."
      },
      {
        question: "Bahçe bakımını kendim yapabilir miyim?",
        answer: "Basit ot yolma ve sulama takipleri bireysel olarak yapılabilir. Ancak gübreleme oranları, budama teknikleri, hastalık teşhisi ve otomatik sistem ayarları gibi konular alanın sağlığını doğrudan etkilediği için profesyonel inceleme önerilir."
      }
    ]
  },
  {
    slug: "peyzaj-maliyetini-etkileyen-faktorler",
    title: "Peyzaj Uygulama Maliyetini Hangi Faktörler Belirler?",
    excerpt: "Sıfırdan bahçe kurulumu veya yenileme projelerinde fiyatlandırmanın nasıl yapıldığını, bütçeyi belirleyen ana bileşenleri inceleyin.",
    category: "Peyzaj Bütçesi",
    heroImage: "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    thumbnailImage: "/images/projects/cankaya-havuz-ve-cevre-duzenleme/cankaya-havuz-ve-cevre-duzenleme-1.jpeg",
    imageAlt: "Peyzaj proje aşaması ve alan incelemesi",
    readingTime: 5,
    publishedAt: "2024-05-15T08:45:00Z",
    seo: {
      title: "Peyzaj Maliyetini Etkileyen Faktörler | Royal Peyzaj",
      description: "Peyzaj ve bahçe düzenleme maliyetleri nasıl hesaplanır? Çim, bitki, sulama, zemin malzemeleri ve projenin alan büyüklüğünün bütçeye etkileri.",
    },
    sections: [
      {
        id: "alanin-buyuklugu-ve-zemin",
        heading: "Alanın Büyüklüğü ve Mevcut Zeminin Durumu",
        paragraphs: [
          "Metrekare, peyzaj maliyetini etkileyen en temel değişkenlerden biridir ancak tek başına yeterli bir ölçüt değildir. Mevcut alanın inşaat artıklarıyla dolu, eğimli veya kötü bir toprak yapısına sahip olması, hafriyat ve zemin ıslahı gerektireceğinden başlangıç maliyetlerini doğrudan değiştirir."
        ]
      },
      {
        id: "tasarim-ve-uygulama",
        heading: "Tasarım ve Uygulama Kapsamı",
        paragraphs: [
          "Taleplerinizin kapsamı bütçenin asıl anahtarıdır. Yalnızca çim ve bitkilendirme yapılan sade bir bahçe ile; içerisinde otomatik sulama, dekoratif doğal taş yollar, istinat duvarları ve aydınlatma bulunan kompleks bir bahçenin bütçesi tamamen farklıdır."
        ]
      },
      {
        id: "bitki-ve-malzeme",
        heading: "Bitki Seçimi, Yaşı ve Miktarı",
        paragraphs: [
          "Peyzajda aynı tür bitkinin fidan boyu ile yıllanmış formlu yetişkin boyu arasında ciddi fiyat farkları vardır. Bahçenizin ilk günden tamamen olgun (yetişkin orman) bir görünüme sahip olmasını istemek, fidan kullanılarak zamanla büyümesinin beklendiği durumlara kıyasla farklı bir yatırım gerektirir."
        ]
      },
      {
        id: "altyapi-ve-sert-zemin",
        heading: "Sulama Altyapısı ve Sert Zemin Uygulamaları",
        paragraphs: [
          "Otomatik sulama altyapısında kullanılacak malzemelerin kalitesi ve vanaların sayısı sistemi uzun vadeli koruyan yatırımlardır.",
          "Aynı şekilde yürüyüş yolları ve oturma alanlarında kullanılacak olan kayrak, traverten, granit veya kilit taşı gibi malzemenin türü, metrekare maliyetlerinde önemli değişiklikler oluşturur."
        ]
      },
      {
        id: "ulasim-saha-kosullari",
        heading: "Ulaşım, Saha Koşulları ve Keşif",
        paragraphs: [
          "Malzemelerin bahçeye taşınma zorluğu (örneğin arka bahçeye vinç ile toprak aktarımı gerekip gerekmemesi) işçilik süresini uzatabilir. Bu nedenle sağlıklı ve gerçekçi bir teklif oluşturabilmek için mutlaka yerinde fiziki keşif yapılmalı, alanın dinamikleri görülmelidir."
        ]
      }
    ],
    relatedServiceSlugs: ["peyzaj-tasarim-ve-uygulama", "bahce-duzenleme", "sert-zemin-ve-dogal-tas"],
    relatedArticleSlugs: ["ankara-iklimine-uygun-bahce-planlama", "otomatik-sulama-sistemi-nasil-planlanir"],
    faq: [
      {
        question: "Metrekare üzerinden standart bir bahçe yapım fiyatı var mıdır?",
        answer: "Hayır, peyzaj sektöründe standart bir metrekare fiyatı yoktur. Kullanılacak bitki boyları, sulama teknolojisi, yapısal zeminler (taş/beton vb.) ve alanın toprak ihtiyacına göre fiyatlar projeden projeye tamamen değişkenlik gösterir."
      },
      {
        question: "Bütçeme uygun bir bahçe planlamak mümkün mü?",
        answer: "Evet, ön görüşme ve keşif sırasında mevcut beklentileriniz ve bütçe aralığınız belirlenerek; maliyeti optimize eden alternatif malzeme seçimleri ve farklı bitki boyları (genç fideler) önerilerek projelendirme yapılabilir."
      },
      {
        question: "Ücretsiz keşif için nasıl talepte bulunabilirim?",
        answer: "İletişim formumuzu doldurarak, doğrudan WhatsApp hattımızdan yazarak veya bizi arayarak adresinizi iletebilirsiniz. Ekibimiz sizin için uygun olan güne keşif randevusu planlayacaktır."
      }
    ]
  }
];
