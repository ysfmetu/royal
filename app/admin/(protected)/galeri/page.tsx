import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Search, Filter, Image as ImageIcon, Video } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Galeri Yönetimi | Royal Peyzaj",
};

interface SearchParams {
  q?: string;
  tur?: string;
  durum?: string;
  page?: string;
}

export default async function AdminGalleryPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requireAdmin();
  const params = await searchParams;
  
  const supabase = await createClient();
  const ITEMS_PER_PAGE = 24;
  const currentPage = Math.max(1, parseInt(params.page || "1", 10));

  let query = supabase
    .from("media")
    .select(`
      *,
      media_categories ( category_id, categories (name) ),
      projects (title)
    `, { count: "exact" });

  // Filters
  if (params.q) {
    query = query.ilike("title", `%${params.q}%`);
  }
  if (params.tur && params.tur !== "tumu") {
    query = query.eq("type", params.tur);
  }
  if (params.durum && params.durum !== "tumu") {
    query = query.eq("status", params.durum);
  }

  // Pagination
  query = query
    .order("created_at", { ascending: false })
    .range((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE - 1);

  const { data: mediaItems, count, error } = await query;

  if (error) {
    console.error("Gallery fetch error:", error);
  }

  const totalPages = count ? Math.ceil(count / ITEMS_PER_PAGE) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-stone-900">Galeri Yönetimi</h1>
          <p className="text-sm text-stone-500 mt-1">
            Site genelindeki tüm fotoğraf ve videoları buradan yönetin. Toplam: {count || 0}
          </p>
        </div>
        <Link
          href="/admin/galeri/yeni"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-forest/90 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
        >
          <Plus className="h-4 w-4" />
          Yeni Medya Yükle
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-md border border-stone-200 shadow-sm flex flex-col sm:flex-row gap-4">
        <form className="flex-1 flex gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              name="q"
              defaultValue={params.q || ""}
              placeholder="Başlığa göre ara..."
              className="w-full rounded-md border-stone-300 pl-9 sm:text-sm focus:ring-forest focus:border-forest"
            />
          </div>
          <select name="tur" defaultValue={params.tur || "tumu"} className="rounded-md border-stone-300 sm:text-sm focus:ring-forest focus:border-forest">
            <option value="tumu">Tüm Türler</option>
            <option value="image">Fotoğraf</option>
            <option value="video">Video</option>
          </select>
          <select name="durum" defaultValue={params.durum || "tumu"} className="rounded-md border-stone-300 sm:text-sm focus:ring-forest focus:border-forest">
            <option value="tumu">Tüm Durumlar</option>
            <option value="published">Yayında</option>
            <option value="draft">Taslak</option>
            <option value="archived">Arşiv</option>
          </select>
          <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200">
            <Filter className="h-4 w-4" />
            Filtrele
          </button>
        </form>
      </div>

      {/* Grid */}
      {mediaItems && mediaItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {mediaItems.map((item) => (
            <div key={item.id} className="group relative flex flex-col overflow-hidden rounded-md border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md">
              <div className="relative aspect-[4/3] bg-stone-100 flex items-center justify-center overflow-hidden">
                {item.type === "image" ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/royal-media/${item.storage_path}`}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative h-full w-full bg-stone-900">
                    {item.poster_path ? (
                      <img
                        src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/royal-media/${item.poster_path}`}
                        alt={item.title}
                        className="h-full w-full object-cover opacity-80"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Video className="h-10 w-10 text-stone-600" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="rounded-full bg-black/50 p-3">
                        <Video className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="absolute left-2 top-2 flex gap-1 flex-col">
                  {item.status === "published" && <span className="rounded bg-green-500/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">YAYINDA</span>}
                  {item.status === "draft" && <span className="rounded bg-stone-500/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">TASLAK</span>}
                  {item.status === "archived" && <span className="rounded bg-orange-500/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">ARŞİV</span>}
                  {item.featured && <span className="rounded bg-yellow-500/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">ÖNE ÇIKAN</span>}
                </div>
              </div>
              
              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-1 text-sm font-semibold text-stone-900" title={item.title}>{item.title}</h3>
                
                <div className="mt-1 flex flex-wrap gap-1">
                  {item.media_categories?.map((mc: { categories: { name: string } }, idx: number) => (
                    <span key={idx} className="text-[10px] text-stone-500 bg-stone-100 rounded px-1.5 py-0.5 line-clamp-1">
                      {mc.categories?.name}
                    </span>
                  ))}
                </div>
                
                {item.projects && (
                  <p className="mt-2 text-[11px] text-stone-500 line-clamp-1">Proje: {item.projects.title}</p>
                )}
                
                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                  <span className="text-[10px] text-stone-400">Sıra: {item.sort_order}</span>
                  <Link
                    href={`/admin/galeri/${item.id}`}
                    className="text-xs font-medium text-forest hover:text-forest/80"
                  >
                    Düzenle →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-md border-2 border-dashed border-stone-200 bg-stone-50 text-center">
          <ImageIcon className="mx-auto h-12 w-12 text-stone-300" />
          <h3 className="mt-4 text-sm font-medium text-stone-900">Medya bulunamadı</h3>
          <p className="mt-1 text-sm text-stone-500">Kriterlerinize uygun fotoğraf veya video yok.</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <Link
            href={`?page=${currentPage - 1}${params.q ? `&q=${params.q}` : ''}${params.tur ? `&tur=${params.tur}` : ''}${params.durum ? `&durum=${params.durum}` : ''}`}
            className={`rounded-md px-3 py-1 text-sm border ${currentPage <= 1 ? 'pointer-events-none opacity-50 border-stone-200 text-stone-400' : 'border-stone-300 text-stone-700 hover:bg-stone-50'}`}
          >
            Önceki
          </Link>
          <span className="text-sm text-stone-600">
            Sayfa {currentPage} / {totalPages}
          </span>
          <Link
            href={`?page=${currentPage + 1}${params.q ? `&q=${params.q}` : ''}${params.tur ? `&tur=${params.tur}` : ''}${params.durum ? `&durum=${params.durum}` : ''}`}
            className={`rounded-md px-3 py-1 text-sm border ${currentPage >= totalPages ? 'pointer-events-none opacity-50 border-stone-200 text-stone-400' : 'border-stone-300 text-stone-700 hover:bg-stone-50'}`}
          >
            Sonraki
          </Link>
        </div>
      )}
    </div>
  );
}
