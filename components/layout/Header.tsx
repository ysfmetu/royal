"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { navItems } from "@/data/navigation";
import SearchPanel from "@/components/ui/SearchPanel";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll on mobile menu open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300 ease-in-out",
          isScrolled
            ? "bg-cream/98 shadow-sm backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        {/* Inner container — controlled height via py */}
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 lg:px-8 lg:py-3.5">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
            aria-label="Royal Peyzaj Ana Sayfa"
          >
            <span
              className={cn(
                "font-serif text-xl font-bold tracking-wide transition-colors duration-300 md:text-2xl",
                isScrolled ? "text-forest" : "text-white"
              )}
            >
              ROYAL
            </span>
            <span
              className={cn(
                "text-[9px] font-light uppercase tracking-[0.35em] transition-colors duration-300",
                isScrolled ? "text-sage" : "text-white/75"
              )}
            >
              PEYZAJ
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Ana navigasyon"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2",
                  isScrolled
                    ? "text-stone-700 hover:text-forest"
                    : "text-white hover:text-white/80"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              id="header-search-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Aramayı aç"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2",
                isScrolled
                  ? "text-stone-600 hover:bg-stone-100 hover:text-forest"
                  : "text-white hover:bg-white/15 hover:text-white"
              )}
            >
              <Search className="h-4.5 w-4.5" style={{ width: "1.1rem", height: "1.1rem" }} aria-hidden="true" />
            </button>
            <Link
              href="/#iletisim"
              id="header-cta-btn"
              className={cn(
                "rounded px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 whitespace-nowrap",
                isScrolled
                  ? "bg-forest text-cream hover:bg-forest/90 focus-visible:ring-forest"
                  : "border border-white/70 bg-white/15 text-white backdrop-blur-sm hover:bg-white/25 focus-visible:ring-white"
              )}
            >
              Ücretsiz Keşif
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              id="mobile-search-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Aramayı aç"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest",
                isScrolled
                  ? "text-stone-600 hover:bg-stone-100"
                  : "text-white hover:bg-white/15"
              )}
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              id="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest",
                isScrolled
                  ? "text-stone-600 hover:bg-stone-100"
                  : "text-white hover:bg-white/15"
              )}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menü"
          className={cn(
            "absolute left-0 right-0 top-full overflow-hidden bg-white shadow-lg transition-all duration-300 lg:hidden",
            isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          )}
        >
          <nav
            aria-label="Mobil navigasyon"
            className="flex flex-col divide-y divide-stone-100 px-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="py-4 text-sm font-medium text-stone-700 transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest"
              >
                {item.label}
              </Link>
            ))}
            <div className="py-4">
              <Link
                href="/#iletisim"
                onClick={closeMobileMenu}
                className="block rounded bg-forest py-3 text-center text-sm font-semibold text-cream hover:bg-forest/90"
              >
                Ücretsiz Keşif
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Search Panel */}
      <SearchPanel
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
