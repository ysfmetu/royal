import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import YeniGaleriClient from "./YeniGaleriClient";

export const metadata = {
  title: "Yeni Medya Ekle | Royal Peyzaj",
};

export default async function YeniGaleriPage() {
  await requireAdmin();
  const supabase = await createClient();

  // Fetch categories and projects to populate form
  const [{ data: categories }, { data: projects }] = await Promise.all([
    supabase.from("categories").select("id, name, slug").order("sort_order", { ascending: true }),
    supabase.from("projects").select("id, title, slug").order("title", { ascending: true })
  ]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-serif font-bold text-stone-900">Yeni Medya Yükle</h1>
        <p className="text-sm text-stone-500 mt-1">
          En fazla 20 dosya seçebilirsiniz. Fotoğraflar 8MB, Videolar 20MB sınırındadır.
        </p>
      </div>

      <YeniGaleriClient 
        categories={categories || []} 
        projects={projects || []} 
      />
    </div>
  );
}
