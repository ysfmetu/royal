import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { generatedMediaIndex } from "@/data/generated/media-index";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  // Find the media for this service category
  const categoryMedia = generatedMediaIndex.filter(m => m.categories.includes(service.slug));
  
  // Try to find the best representative media
  let displayMedia = null;
  const photos = categoryMedia.filter(m => m.type === 'image');
  const videos = categoryMedia.filter(m => m.type === 'video');

  const featuredPhoto = photos.find(m => m.featured);
  const sortedPhotos = [...photos].sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));
  
  if (featuredPhoto) {
    displayMedia = featuredPhoto;
  } else if (sortedPhotos.length > 0) {
    displayMedia = sortedPhotos[0];
  } else if (videos.length > 0) {
    displayMedia = videos[0]; // will use poster
  }

  const imageSrc = displayMedia ? (displayMedia.type === 'image' ? displayMedia.src : displayMedia.poster) : null;
  const imageAlt = displayMedia?.title || `${service.title} uygulaması`;

  return (
    <Link
      href={`/hizmetler/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-sm bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)] ring-1 ring-stone-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
    >
      {/* Image — fixed aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 flex flex-col items-center justify-center text-center p-4">
        {imageSrc ? (
          <>
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent z-10" />
          </>
        ) : (
          <span className="text-sm font-medium text-stone-500">
            Bu hizmete ait saha görselleri yakında eklenecektir.
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 md:p-5 z-20 bg-white">
        <h3 className="mb-1.5 font-serif text-sm font-semibold leading-snug text-stone-900 transition-colors group-hover:text-forest md:text-base">
          {service.title}
        </h3>
        <p className="flex-1 text-xs leading-relaxed text-stone-500 line-clamp-3 md:text-sm">
          {service.shortDescription}
        </p>
        <span className="mt-3 inline-block text-[11px] font-semibold uppercase tracking-widest text-sage">
          Detaylar →
        </span>
      </div>
    </Link>
  );
}
