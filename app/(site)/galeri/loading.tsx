export default function GalleryLoading() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero Skeleton */}
      <section className="bg-[#0d1f14] pb-16 pt-28 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-8 h-4 w-48 animate-pulse rounded bg-white/20" />
          <div className="mb-4 h-12 w-3/4 animate-pulse rounded bg-white/20 md:w-1/2" />
          <div className="h-6 w-full animate-pulse rounded bg-white/10 md:w-2/3" />
        </div>
      </section>

      {/* Main Content Skeleton */}
      <section className="flex-1 bg-stone-50 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {/* Filters Skeleton */}
          <div className="mb-8 flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-9 w-24 animate-pulse rounded-full bg-stone-200"
              />
            ))}
          </div>
          
          {/* Type filters Skeleton */}
          <div className="mb-12 flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-7 w-16 animate-pulse rounded-md bg-stone-200"
              />
            ))}
          </div>

          {/* Grid Skeleton */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 lg:gap-6">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] w-full animate-pulse rounded-lg bg-stone-200"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
