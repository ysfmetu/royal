import { services } from "../data/services";
import { projects } from "../data/projects";
import { articles } from "../data/articles";
import { faqItems } from "../data/faq";
import { MEDIA_CATEGORIES } from "../data/media-categories";
import { generatedMediaIndex } from "../data/generated/media-index";
import { normalizeTurkishSearch } from "../lib/search";

interface SearchResult {
  type: string;
  title: string;
  description?: string;
  href: string;
  _normalizedTarget: string;
}

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [];
  
  const add = (type: string, title: string, description: string | undefined, href: string) => {
    const textToNormalize = [title, description].filter(Boolean).join(" ");
    results.push({
      type,
      title,
      description,
      href,
      _normalizedTarget: normalizeTurkishSearch(textToNormalize)
    });
  };

  services.forEach((s) => {
    const keywords = [
      s.slug === "yuzme-havuzu" ? "havuz villa havuzu havuz yapımı" : "",
      s.slug === "selale" ? "dekoratif şelale su öğesi su ogesi" : "",
      s.slug === "yapay-kaya" ? "dekoratif kaya havuz kayası" : "",
      s.slug === "dis-cephe" ? "bina çevresi bina cevresi dış alan" : "",
      s.slug === "kilit-tasi" ? "parke taşı parke tasi zemin taşı" : "",
      s.slug === "bordur-tasi" ? "bordür bordur kenar taşı" : ""
    ].join(" ");
    add("hizmet", s.title, (s.shortDescription || s.description) + " " + keywords, `/hizmetler/${s.slug}`);
  });
  projects.forEach((p) =>
    add("proje", p.title, p.location + " · " + p.projectType, `/projeler/${p.slug}`)
  );
  articles.forEach((a) =>
    add("rehber", a.title, a.category + " · " + a.readingTime + " dk okuma", `/peyzaj-rehberi/${a.slug}`)
  );
  faqItems.forEach((f) =>
    add("sss", f.question, f.answer.slice(0, 100) + "…", "/#sss")
  );
  
  MEDIA_CATEGORIES.forEach((c) => {
    const hasContent = generatedMediaIndex.some(m => m.categories.includes(c.slug));
    if (hasContent) {
      add("kategori", c.name, c.description, `/projeler/kategori/${c.slug}`);
    }
  });
  
  const pages = [
    { title: "Ana Sayfa", href: "/" },
    { title: "Hizmetler", href: "/hizmetler", desc: "Tüm peyzaj hizmetlerimiz" },
    { title: "Projeler", href: "/projeler", desc: "Tamamlanan peyzaj projelerimiz" },
    { title: "Hakkımızda", href: "/hakkimizda", desc: "Royal Peyzaj hakkında" },
    { title: "İletişim", href: "/iletisim", desc: "Bize ulaşın ve teklif alın" },
    { title: "Peyzaj Rehberi", href: "/peyzaj-rehberi", desc: "Bahçe bakım ve tasarım fikirleri" },
  ];
  
  pages.forEach(p => add("sayfa", p.title, p.desc, p.href));

  return results;
}

const INDEX = buildIndex();

function searchSiteContent(query: string): SearchResult[] {
  const normalizedQuery = normalizeTurkishSearch(query);
  const normalizedQueryWords = normalizedQuery.split(" ").filter(Boolean);
  return normalizedQueryWords.length > 0
    ? INDEX.filter((item) => normalizedQueryWords.every(word => item._normalizedTarget.includes(word)))
    : [];
}

const queries = [
  "yüzme havuzu",
  "yuzme havuzu",
  "şelale",
  "selale",
  "yapay kaya",
  "dış cephe",
  "dis cephe",
  "kilit taşı",
  "kilit tasi",
  "bordür taşı",
  "bordur tasi"
];

let allPassed = true;

console.log("Starting search tests...");

queries.forEach(query => {
  const results = searchSiteContent(query);
  const normalizedQuery = normalizeTurkishSearch(query);
  
  let passed = true;
  
  // A query might return 0 if the category is empty and the word doesn't appear elsewhere.
  // Let's check if there's any content expected for this query.
  const categoryMatch = MEDIA_CATEGORIES.find(c => normalizeTurkishSearch(c.name) === normalizedQuery);
  const hasContent = categoryMatch ? generatedMediaIndex.some(m => m.categories.includes(categoryMatch.slug)) : true;

  if (hasContent && results.length === 0) passed = false;

  if (!passed) allPassed = false;

  console.log(`Query: '${query}' | Normalized: '${normalizedQuery}' | Results: ${results.length} | Passed: ${passed}`);
  if (results.length > 0) {
    console.log(`  -> First result: [${results[0].type}] ${results[0].title}`);
  }
});

if (!allPassed) {
  console.error("Some search tests failed!");
  process.exit(1);
} else {
  console.log("All search tests passed!");
  process.exit(0);
}
