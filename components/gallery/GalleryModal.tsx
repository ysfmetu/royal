"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import type { GalleryMediaItem } from "@/lib/queries/gallery";

interface GalleryModalProps {
  items: GalleryMediaItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Full-screen accessible lightbox modal for gallery items.
 *
 * Features:
 * - Focus trap (Tab/Shift+Tab cycle within modal)
 * - Focus restoration to trigger element on close
 * - ESC to close, backdrop click to close
 * - ArrowLeft/ArrowRight navigation
 * - Body scroll lock with cleanup
 * - Video pause on close and on navigation
 * - prefers-reduced-motion support
 */
export default function GalleryModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const prefersReducedMotion = useRef(false);

  const item = items[activeIndex];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < items.length - 1;

  // Store the element that triggered the modal for focus restoration
  useEffect(() => {
    triggerRef.current = document.activeElement;
  }, []); // Only on mount

  // Check reduced motion preference
  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  // Body scroll lock
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);

  // Focus the close button on open
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  // Pause video and reset on navigation or close
  const pauseVideo = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      try {
        vid.currentTime = 0;
      } catch {
        // Some browsers may throw on currentTime set
      }
    }
  }, []);

  // Handle close with cleanup
  const handleClose = useCallback(() => {
    pauseVideo();
    onClose();
    // Restore focus to the trigger element
    requestAnimationFrame(() => {
      if (triggerRef.current && triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    });
  }, [onClose, pauseVideo]);

  // Handle navigation
  const goTo = useCallback(
    (index: number) => {
      pauseVideo();
      onNavigate(index);
    },
    [onNavigate, pauseVideo]
  );

  const goPrev = useCallback(() => {
    if (hasPrev) goTo(activeIndex - 1);
  }, [hasPrev, activeIndex, goTo]);

  const goNext = useCallback(() => {
    if (hasNext) goTo(activeIndex + 1);
  }, [hasNext, activeIndex, goTo]);

  // Focus trap implementation
  const handleFocusTrap = useCallback((e: KeyboardEvent) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusableElements = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length === 0) return;

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, []);

  // Keyboard handler
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case "Escape":
          e.preventDefault();
          handleClose();
          break;
        case "ArrowLeft":
          e.preventDefault();
          goPrev();
          break;
        case "ArrowRight":
          e.preventDefault();
          goNext();
          break;
        case "Tab":
          // Focus trap
          handleFocusTrap(e);
          break;
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleClose, goPrev, goNext, handleFocusTrap]);

  // Backdrop click handler
  function handleBackdropClick(e: React.MouseEvent) {
    // Only close if clicking the backdrop itself, not modal content
    if (e.target === e.currentTarget) {
      handleClose();
    }
  }

  if (!item) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title || "Medya"} — ${item.type === "video" ? "Video" : "Fotoğraf"} önizleme`}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Close button — fixed position, always visible including mobile */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={handleClose}
        className="absolute right-3 top-3 z-[110] flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4 sm:top-4"
        aria-label="Modalı kapat"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Navigation arrows */}
      {hasPrev && (
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4 sm:h-12 sm:w-12"
          aria-label="Önceki medya"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </button>
      )}
      {hasNext && (
        <button
          type="button"
          onClick={goNext}
          className="absolute right-2 top-1/2 z-[110] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4 sm:h-12 sm:w-12"
          aria-label="Sonraki medya"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </button>
      )}

      {/* Content */}
      <div
        className="relative z-[105] flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto px-4 sm:px-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Media display */}
        <div className="relative flex items-center justify-center">
          {item.type === "image" ? (
            <div className="relative w-full" style={{ maxHeight: "70vh" }}>
              <Image
                src={item.src}
                alt={item.alt_text || item.title || "Galeri fotoğrafı"}
                width={item.width || 1200}
                height={item.height || 800}
                className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 80vw, 1024px"
                priority
              />
            </div>
          ) : (
            <video
              ref={videoRef}
              key={item.id}
              src={item.src}
              poster={item.posterSrc || undefined}
              controls
              preload="metadata"
              playsInline
              className="mx-auto max-h-[70vh] w-full rounded-lg"
            >
              Tarayıcınız video oynatmayı desteklemiyor.
            </video>
          )}
        </div>

        {/* Info area */}
        <div className="mt-4 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              {item.title && (
                <h2 className="font-serif text-lg font-bold text-white sm:text-xl">
                  {item.title}
                </h2>
              )}
              {item.alt_text && (
                <p className="mt-1 text-sm text-white/60">{item.alt_text}</p>
              )}
              {item.description && (
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {item.description}
                </p>
              )}
            </div>
            {/* Counter */}
            <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          {/* Category badges & project link */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {item.category_names.map((name) => (
              <span
                key={name}
                className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80"
              >
                {name}
              </span>
            ))}
            {item.project && (
              <Link
                href={`/projeler/${item.project.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-sage/20 px-3 py-1 text-xs font-medium text-sage transition-colors hover:bg-sage/30"
              >
                {item.project.title}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
