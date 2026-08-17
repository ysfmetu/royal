"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Video autoplay blocked — fallback poster is already shown
      });
    }
  }, []);

  return (
    <section
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden"
      aria-label="Ana hero bölümü"
    >
      {/* Background: video with poster fallback */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/hero.mp4"
          poster="/images/hero-poster.jpg"
          muted
          autoPlay
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        {/* Poster image — always rendered as base layer */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero/royal-peyzaj-hero.jpeg"
            alt="Ankara'da lüks villa bahçesi — Royal Peyzaj"
            fill
            priority
            sizes="100vw"
            className="object-cover motion-safe:animate-hero-zoom"
            style={{ zIndex: -1 }}
          />
        </div>
        {/* Multi-layer overlay: stronger coverage, forest-tinted, not pure black */}
        <div className="absolute inset-0 bg-[#0d1f14]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1f14]/40 via-transparent to-[#0d1f14]/30" />
      </div>

      {/* Hero Content — vertically centered, moderate max-width */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-24 text-center md:px-8 md:pt-20">
        {/* Eyebrow */}
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/75 md:text-sm">
          Ankara Peyzaj Tasarım ve Uygulama
        </p>

        {/* Main Heading — all cream, max 2 lines on desktop */}
        <h1 className="font-serif font-bold leading-[1.15] text-white" style={{ fontSize: "clamp(2.25rem, 5vw + 0.5rem, 4.5rem)" }}>
          Doğayı Yaşam Alanlarınıza Taşıyoruz
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/85 md:mt-6 md:text-lg">
          Royal Peyzaj, Ankara&apos;nın iklimine uygun, estetik ve uzun ömürlü
          peyzaj çözümleri tasarlar ve uygular.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/#projeler"
            id="hero-projects-btn"
            className="inline-flex min-h-[50px] min-w-[168px] items-center justify-center gap-2 rounded bg-sage px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-sage/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            Projeleri İncele
          </Link>
          <Link
            href="/#iletisim"
            id="hero-contact-btn"
            className="inline-flex min-h-[50px] min-w-[168px] items-center justify-center gap-2 rounded border border-white/60 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/90 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            Ücretsiz Keşif
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <a
          href="#hizmetler"
          aria-label="Aşağı kaydır"
          className="flex flex-col items-center gap-1.5 text-white/50 transition-colors hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span className="text-[9px] uppercase tracking-widest">Keşfet</span>
          <ChevronDown
            className="h-4 w-4 motion-safe:animate-bounce"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
