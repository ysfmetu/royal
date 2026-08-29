"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateMediaAction, archiveMediaAction, deleteMediaAction } from "../actions";
import { Loader2, Trash2, Archive, Save, CheckCircle2, AlertCircle } from "lucide-react";


type Category = { id: string; name: string; slug: string };
type Project = { id: string; title: string; slug: string };

export default function EditGaleriClient({ categories, projects, media }: { categories: Category[], projects: Project[], media: Record<string, unknown> & { id: string; title: string; alt_text?: string; description?: string; category_ids: string[]; project_id?: string; status: "draft"|"published"|"archived"; featured: boolean; sort_order: number; type: string; mime_type?: string; file_size: number; width?: number; height?: number; duration_seconds?: number; checksum?: string; storage_path: string; poster_path?: string } }) {
  const router = useRouter();
  const [formData, setFormData] = useState<{
    title: string;
    alt_text: string;
    description: string;
    category_ids: string[];
    project_id: string;
    status: "draft" | "published" | "archived";
    featured: boolean;
    sort_order: number | "";
  }>({
    title: media.title,
    alt_text: media.alt_text || "",
    description: media.description || "",
    category_ids: media.category_ids,
    project_id: media.project_id || "",
    status: media.status,
    featured: media.featured,
    sort_order: media.sort_order,
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error", text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const previewSrc = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/royal-media/${media.storage_path}`;

  const handleUpdate = async () => {
    setSaving(true);
    setMessage(null);
    setFieldErrors({});
    try {
      const data = new FormData();
      data.append("id", media.id);
      data.append("title", formData.title);
      data.append("alt_text", formData.alt_text);
      data.append("description", formData.description);
      
      formData.category_ids.forEach(cId => {
        data.append("category_ids", cId);
      });
      
      data.append("project_id", formData.project_id);
      data.append("status", formData.status);
      data.append("featured", String(formData.featured));
      data.append("sort_order", String(formData.sort_order));

      const result = await updateMediaAction(data);
      if (result.success) {
        setMessage({ type: "success", text: "Değişiklikler kaydedildi." });
        router.refresh();
      } else {
        setMessage({ type: "error", text: result.error || "Hata oluştu." });
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
      }
    } catch (err: unknown) {
      const e = err as Error;
      setMessage({ type: "error", text: e.message || "Bir hata oluştu." });
    }
    setSaving(false);
  };

  const handleArchive = async () => {
    setSaving(true);
    const result = await archiveMediaAction(media.id);
    if (result.success) {
      setFormData(prev => ({ ...prev, status: "archived" }));
      setMessage({ type: "success", text: "Medya arşivlendi." });
      router.refresh();
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (deleteConfirmText !== media.title) return;
    setDeleting(true);
    const result = await deleteMediaAction(media.id, deleteConfirmText);
    if (result.success) {
      router.push("/admin/galeri");
    } else {
      setMessage({ type: "error", text: result.error || "Silinemedi." });
      setDeleting(false);
      setDeleteModalOpen(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Preview Column */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-stone-100 rounded-md overflow-hidden aspect-[4/3] relative border border-stone-200">
            {media.type === "image" ? (
              <img src={previewSrc} alt={media.title} className="w-full h-full object-cover" />
            ) : (
              <video src={previewSrc} className="w-full h-full object-cover" controls preload="metadata" />
            )}
          </div>
          <div className="bg-white p-4 rounded-md shadow-sm border border-stone-200 text-xs text-stone-600 space-y-2">
            <p><span className="font-semibold text-stone-900">Tür:</span> {media.type === "image" ? "Fotoğraf" : "Video"}</p>
            <p><span className="font-semibold text-stone-900">MIME:</span> {media.mime_type}</p>
            <p><span className="font-semibold text-stone-900">Boyut:</span> {(media.file_size / 1024 / 1024).toFixed(2)} MB</p>
            <p><span className="font-semibold text-stone-900">Boyutlar:</span> {media.width} x {media.height}</p>
            {media.type === "video" && <p><span className="font-semibold text-stone-900">Süre:</span> {media.duration_seconds} sn</p>}
            <p><span className="font-semibold text-stone-900">Checksum:</span> {media.checksum}</p>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-md shadow-sm border border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {message && (
              <div className={`sm:col-span-2 p-3 rounded-md flex items-center gap-2 text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {message.type === 'success' ? <CheckCircle2 className="w-4 h-4"/> : <AlertCircle className="w-4 h-4"/>}
                {message.text}
              </div>
            )}

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700">Başlık *</label>
              <input name="title" type="text" className="mt-1 w-full rounded-md border-stone-300" value={formData.title} onChange={e => setFormData(prev => ({...prev, title: e.target.value}))} />
              {fieldErrors.title && <p className="text-red-500 text-xs mt-1">{fieldErrors.title[0]}</p>}
            </div>
            
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700">Alt Metin</label>
              <input name="alt_text" type="text" className="mt-1 w-full rounded-md border-stone-300" value={formData.alt_text} onChange={e => setFormData(prev => ({...prev, alt_text: e.target.value}))} />
              {fieldErrors.alt_text && <p className="text-red-500 text-xs mt-1">{fieldErrors.alt_text[0]}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-stone-700">Açıklama</label>
              <textarea name="description" rows={3} className="mt-1 w-full rounded-md border-stone-300" value={formData.description} onChange={e => setFormData(prev => ({...prev, description: e.target.value}))} />
              {fieldErrors.description && <p className="text-red-500 text-xs mt-1">{fieldErrors.description[0]}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700">Kategoriler *</label>
              <select name="category_ids" multiple className="mt-1 w-full h-32 rounded-md border-stone-300" value={formData.category_ids} onChange={e => setFormData(prev => ({...prev, category_ids: Array.from(e.target.selectedOptions, o => o.value)}))}>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {fieldErrors.category_ids && <p className="text-red-500 text-xs mt-1">{fieldErrors.category_ids[0]}</p>}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700">Bağlı Proje</label>
                <select name="project_id" className="mt-1 w-full rounded-md border-stone-300" value={formData.project_id} onChange={e => setFormData(prev => ({...prev, project_id: e.target.value}))}>
                  <option value="">-- Yok --</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
                {fieldErrors.project_id && <p className="text-red-500 text-xs mt-1">{fieldErrors.project_id[0]}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700">Yayın Durumu</label>
                <select name="status" className="mt-1 w-full rounded-md border-stone-300" value={formData.status} onChange={e => setFormData(prev => ({...prev, status: e.target.value as "draft"|"published"|"archived"}))}>
                  <option value="draft">Taslak</option>
                  <option value="published">Yayında</option>
                  <option value="archived">Arşiv</option>
                </select>
                {fieldErrors.status && <p className="text-red-500 text-xs mt-1">{fieldErrors.status[0]}</p>}
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
                  <input name="featured" type="checkbox" className="rounded text-forest focus:ring-forest" checked={formData.featured} onChange={e => setFormData(prev => ({...prev, featured: e.target.checked}))} />
                  Öne Çıkar
                </label>
                <div className="flex flex-col gap-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
                    Sıra:
                    <input name="sort_order" type="number" className="w-16 rounded border-stone-300 px-2 py-1 text-sm" value={formData.sort_order === "" ? "" : formData.sort_order} onChange={e => setFormData(prev => ({...prev, sort_order: e.target.value === "" ? "" as unknown as number : parseInt(e.target.value)}))} />
                  </label>
                  {fieldErrors.sort_order && <p className="text-red-500 text-xs mt-1">{fieldErrors.sort_order[0]}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between border-t border-stone-200 pt-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                className="inline-flex items-center gap-2 rounded border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" /> Sil
              </button>
              {formData.status !== "archived" && (
                <button
                  type="button"
                  onClick={handleArchive}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50"
                >
                  <Archive className="w-4 h-4" /> Arşivle
                </button>
              )}
            </div>
            
            <button
              type="button"
              onClick={handleUpdate}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded bg-forest px-6 py-2 text-sm font-medium text-white hover:bg-forest/90"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Değişiklikleri Kaydet
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-md max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold text-stone-900 mb-2">Medyayı Kalıcı Olarak Sil</h3>
            <p className="text-sm text-stone-600 mb-4">
              Bu işlem geri alınamaz. İlgili dosya depolama alanından ve tüm kayıtları veritabanından kalıcı olarak silinecektir.
              Lütfen onaylamak için aşağıdaki alana tam olarak <strong className="text-stone-900 select-all">{media.title}</strong> yazın.
            </p>
            <input 
              type="text" 
              className="w-full rounded border-stone-300 mb-6" 
              value={deleteConfirmText} 
              onChange={e => setDeleteConfirmText(e.target.value)} 
              placeholder="Başlığı buraya yazın..."
            />
            <div className="flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setDeleteModalOpen(false)} 
                className="px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded"
              >
                İptal
              </button>
              <button 
                type="button" 
                onClick={handleDelete}
                disabled={deleteConfirmText !== media.title || deleting}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded disabled:opacity-50 inline-flex items-center gap-2"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Kalıcı Olarak Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
