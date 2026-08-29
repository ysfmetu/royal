import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import EditGaleriClient from "./EditGaleriClient";

export const metadata = {
  title: "Medya Düzenle | Royal Peyzaj",
};

export default async function EditGaleriPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  const supabase = await createClient();

  const [{ data: categories }, { data: projects }, { data: media, error }] = await Promise.all([
    supabase.from("categories").select("id, name, slug").order("sort_order", { ascending: true }),
    supabase.from("projects").select("id, title, slug").order("title", { ascending: true }),
    supabase.from("media").select(`*, media_categories (category_id)`).eq("id", id).single()
  ]);

  if (error || !media) {
    notFound();
  }

  // Format the media for the client
  const mediaData = {
    ...media,
    category_ids: media.media_categories.map((mc: { category_id: string }) => mc.category_id)
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-serif font-bold text-stone-900">Medya Düzenle</h1>
        <p className="text-sm text-stone-500 mt-1">
          {media.title}
        </p>
      </div>

      <EditGaleriClient 
        categories={categories || []} 
        projects={projects || []} 
        media={mediaData}
      />
    </div>
  );
}
