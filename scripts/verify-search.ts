import { services } from "../data/services";
import { projects } from "../data/projects";
import { articles } from "../data/articles";
import { faqItems } from "../data/faq";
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

  services.forEach((s) =>
    add("hizmet", s.title, s.shortDescription || s.description, `/hizmetler/${s.slug}`)
  );
  projects.forEach((p) =>
    add("proje", p.title, p.location + " · " + p.projectType, `/projeler/${p.slug}`)
  );
  articles.forEach((a) =>
    add("rehber", a.title, a.category + " · " + a.readingTime + " dk okuma", `/peyzaj-rehberi/${a.slug}`)
  );
  faqItems.forEach((f) =>
    add("sss", f.question, f.answer.slice(0, 100) + "…", "/#sss")
  );
  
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
  "cankaya",
  "çankaya",
  "havuz",
  "kilit tasi",
  "kilit taşı",
  "yuruyus yolu",
  "yürüyüş yolu",
  "villa bahcesi",
  "villa bahçesi",
  "rulo cim",
  "sulama",
  "bahce bakimi",
  "peyzaj maliyeti",
  "   ÇİM   ",
  "GÖLBAŞI",
  "incek"
];

let allPassed = true;

console.log("Starting search tests...");

queries.forEach(query => {
  const results = searchSiteContent(query);
  const normalizedQuery = normalizeTurkishSearch(query);
  
  let passed = true;
  
  // Custom checks
  if (query.toLowerCase() === "gölbaşi" || query.toLowerCase() === "gölbaşı" || query.toLowerCase() === "incek") {
    // Should NOT return old test projects
    const hasOldProject = results.some(r => r.type === "proje" && (r.title.includes("Gölbaşı") || r.title.includes("İncek")));
    if (hasOldProject) passed = false;
  } else {
    // Should return > 0 results for real queries
    if (results.length === 0) passed = false;
  }

  if (!passed) allPassed = false;

  console.log(`Query: '${query}' | Normalized: '${normalizedQuery}' | Results: ${results.length} | Passed: ${passed}`);
  if (results.length > 0 && query !== "GÖLBAŞI" && query !== "incek") {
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
