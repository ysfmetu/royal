export const MEDIA_CATEGORIES = [
  {
    slug: "yuzme-havuzu",
    name: "Yüzme Havuzu",
    description: "Yüzme havuzu yapımı, havuz çevresi ve tamamlanmış havuz uygulamaları."
  },
  {
    slug: "selale",
    name: "Şelale",
    description: "Dekoratif şelale ve su hareketi uygulamaları."
  },
  {
    slug: "yapay-kaya",
    name: "Yapay Kaya",
    description: "Yapay kaya, kaya görünümlü dekorasyon ve havuz çevresi uygulamaları."
  },
  {
    slug: "dis-cephe",
    name: "Dış Cephe",
    description: "Bina çevresi, dış cephe ve çevre düzenleme uygulamaları."
  },
  {
    slug: "kilit-tasi",
    name: "Kilit Taşı",
    description: "Araç ve yaya alanlarında gerçekleştirilen kilit taşı döşeme uygulamaları."
  },
  {
    slug: "bordur-tasi",
    name: "Bordür Taşı",
    description: "Yol, yürüyüş alanı ve peyzaj sınırlarında kullanılan bordür taşı uygulamaları."
  }
] as const;

export type MediaCategorySlug = typeof MEDIA_CATEGORIES[number]["slug"];
