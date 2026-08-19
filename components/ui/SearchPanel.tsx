"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X, Search } from "lucide-react";
import Link from "next/link";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { faqItems } from "@/data/faq";
import { articles } from "@/data/articles";
import { MEDIA_CATEGORIES } from "@/data/media-categories";
import { generatedMediaIndex } from "@/data/generated/media-index";
import { normalizeTurkishSearch } from "@/lib/search";

interface SearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  type: "hizmet" | "proje" | "sss" | "rehber" | "sayfa" | "kategori";
  title: string;
  description?: string;
  href: string;
  _normalizedTarget: string; // for internal searching
}

function buildIndex(): SearchResult[] {
  const results: SearchResult[] = [];
  
  const add = (type: SearchResult["type"], title: string, description: string | undefined, href: string) => {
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
    // We append the keywords as a hidden part of the search text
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
  
  // Basic Pages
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

const TYPE_LABELS: Record<string, string> = {
  hizmet: "Hizmet",
  proje: "Proje",
  rehber: "Peyzaj Rehberi",
  sayfa: "Sayfa",
  sss: "Sık Sorulan Soru",
  kategori: "Uygulama Kategorisi",
};

export default function SearchPanel({ isOpen, onClose }: SearchPanelProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = normalizeTurkishSearch(query);
  const normalizedQueryWords = normalizedQuery.split(" ").filter(Boolean);
  const results =
    normalizedQueryWords.length > 0
      ? INDEX.filter((item) => normalizedQueryWords.every(word => item._normalizedTarget.includes(word)))
      : [];

  // Group by type
  const grouped = results.reduce<Record<string, SearchResult[]>>((acc, item) => {
    if (!acc[item.type]) acc[item.type] = [];
    acc[item.type].push(item);
    return acc;
  }, {});

  // Lock scroll and focus input when open; reset query on close via state in callback
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
      return undefined;
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    },
    [handleClose]
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-forest/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Arama paneli"
      onKeyDown={handleKeyDown}
    >
      {/* Header */}
      <div className="border-b border-white/10 px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-3xl items-center gap-4">
          <Search className="h-5 w-5 flex-shrink-0 text-sage" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hizmet, proje veya soru arayın…"
            className="flex-1 bg-transparent text-lg text-cream placeholder-cream/40 focus:outline-none"
            aria-label="Arama"
            autoComplete="off"
          />
          <button
            onClick={handleClose}
            aria-label="Aramayı kapat"
            className="flex h-10 w-10 items-center justify-center rounded text-cream/60 transition-colors hover:bg-white/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
        <div className="mx-auto max-w-3xl">
          {query.trim().length < 2 && (
            <p className="text-sm text-cream/40">
              En az 2 karakter girerek aramaya başlayın.
            </p>
          )}
          {query.trim().length >= 2 && results.length === 0 && (
            <p className="text-sm text-cream/60">
              &ldquo;{query}&rdquo; için sonuç bulunamadı.
            </p>
          )}

          {Object.entries(grouped).map(([type, items]) => (
            <div key={type} className="mb-8">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-sage">
                {TYPE_LABELS[type] ?? type}
              </h3>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.href}
                      onClick={handleClose}
                      className="flex flex-col rounded p-3 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                    >
                      <span className="font-medium text-cream">{item.title}</span>
                      {item.description && (
                        <span className="mt-0.5 text-sm text-cream/60 line-clamp-1">
                          {item.description}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
