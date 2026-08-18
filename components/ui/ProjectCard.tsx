import Image from "next/image";
import Link from "next/link";
import { MapPin, Tag } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={project.href}
      className="group relative block overflow-hidden rounded-sm shadow-[0_2px_8px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
    >
      {/* Image container — fixed aspect ratio for consistency */}
      <div className="relative aspect-[3/2] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[3/2]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Badges container */}
        <div className="absolute left-3 top-3 z-10 flex flex-col gap-1.5 sm:left-4 sm:top-4">
          {project.isRepresentative && (
            <div className="rounded bg-forest/90 px-2 py-1 text-[10px] font-medium tracking-wide text-cream backdrop-blur-sm w-fit">
              Temsilî Proje Sunumu
            </div>
          )}
          {project.videos && project.videos.length > 0 && (
            <div className="rounded bg-stone-900/80 px-2 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur-sm w-fit flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              Video Mevcut
            </div>
          )}
        </div>

        {/* Strong gradient — bottom 60% for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a10]/90 via-[#0a1a10]/40 to-transparent" />

        {/* Semi-transparent panel at bottom for extra contrast */}
        <div className="absolute bottom-0 left-0 right-0 px-4 py-4">
          <h3 className="font-serif text-sm font-semibold leading-tight text-white drop-shadow-sm md:text-base">
            {project.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <span className="flex items-center gap-1 text-[11px] text-white/80">
              <MapPin className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
              {project.location}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-white/70">
              <Tag className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
              {project.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
