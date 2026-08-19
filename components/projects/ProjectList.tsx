"use client";

import { useState } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/data/projects";
import { MEDIA_CATEGORIES } from "@/data/media-categories";
import { cn } from "@/lib/utils";

interface ProjectListProps {
  initialProjects: Project[];
}

const ALL_FILTER = "Tümü";

export default function ProjectList({ initialProjects }: ProjectListProps) {
  const [activeFilter, setActiveFilter] = useState<string>(ALL_FILTER);

  const filters = [ALL_FILTER, ...MEDIA_CATEGORIES.map(c => c.name)];

  const filteredProjects =
    activeFilter === ALL_FILTER
      ? initialProjects
      : initialProjects.filter((p) => {
          const categorySlug = MEDIA_CATEGORIES.find(c => c.name === activeFilter)?.slug;
          if (!categorySlug) return false;
          
          const hasImage = p.gallery.some(img => img.categories.includes(categorySlug));
          const hasVideo = p.videos?.some(vid => vid.categories.includes(categorySlug));
          
          return hasImage || hasVideo;
        });

  return (
    <div className="mx-auto w-full max-w-7xl">
      {/* Filter Buttons */}
      <div
        className="mb-12 flex flex-wrap items-center justify-center gap-2 md:gap-3"
        role="group"
        aria-label="Uygulama Kategorileri"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2",
                isActive
                  ? "border-forest bg-forest text-white"
                  : "border-stone-200 bg-white text-stone-600 hover:border-forest hover:text-forest"
              )}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {/* Aria-live region to announce changes to screen readers */}
      <div aria-live="polite" className="sr-only">
        {filteredProjects.length} proje listelendi.
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-sm border border-dashed border-stone-200 bg-stone-50 p-8 text-center">
          <p className="text-lg font-medium text-stone-900">Sonuç bulunamadı</p>
          <p className="mt-2 text-sm text-stone-500">
            Seçtiğiniz kategoriye ait onaylı saha içeriği henüz eklenmedi.
          </p>
          <button
            onClick={() => setActiveFilter(ALL_FILTER)}
            className="mt-6 text-sm font-semibold text-forest underline hover:text-forest/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            Tüm Projeleri Göster
          </button>
        </div>
      )}
    </div>
  );
}
