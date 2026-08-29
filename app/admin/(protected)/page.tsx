import { getCurrentUser } from "@/lib/auth/admin";
import { FolderKanban, Images } from "lucide-react";

export const dynamic = "force-dynamic";

/**
 * Admin Dashboard Page.
 * Displays administrative options with placeholder links for upcoming features.
 */
export default async function AdminDashboardPage() {
  const user = await getCurrentUser();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold text-stone-900">
          Yönetim Paneli
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Royal Peyzaj proje ve galeri içeriklerini bu panelden yönetebilirsiniz.
        </p>
      </div>

      {/* User Info Banner */}
      {user?.email && (
        <div className="rounded-md bg-stone-200/50 p-4 border border-stone-200 max-w-xl">
          <span className="text-sm text-stone-700">
            Aktif Yönetici Oturumu: <strong className="font-semibold text-stone-900">{user.email}</strong>
          </span>
        </div>
      )}

      {/* Grid Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Projects Card */}
        <div className="flex flex-col rounded-md border border-stone-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
            <FolderKanban className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-stone-900">Projeler</h2>
          <p className="mt-2 text-sm text-stone-500 flex-1">
            Projeleri listeleyin, yeni projeler ekleyin veya mevcut olanları güncelleyin.
          </p>
          <div className="mt-6 flex items-center">
            <span className="rounded bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
              Sonraki Fazda Etkinleştirilecek
            </span>
          </div>
        </div>

        {/* Gallery Card */}
        <div className="flex flex-col rounded-md border border-stone-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-forest/10 text-forest">
            <Images className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-stone-900">Galeri</h2>
          <p className="mt-2 text-sm text-stone-500 flex-1">
            Yapay kaya, yüzme havuzu, şelale ve diğer kategorilerdeki görselleri yönetin.
          </p>
          <div className="mt-6 flex items-center">
            <span className="rounded bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-500 uppercase tracking-wider">
              Sonraki Fazda Etkinleştirilecek
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
