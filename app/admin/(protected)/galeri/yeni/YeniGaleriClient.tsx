"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { mediaConfig, AllowedMimeType } from "@/config/media";
import { createMediaRecordAction } from "../actions";
import { Image as ImageIcon, X, UploadCloud, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { MediaCreateInput } from "@/lib/validations/media";

type Category = { id: string; name: string; slug: string };
type Project = { id: string; title: string; slug: string };

interface FileItem {
  id: string;
  file: File;
  previewUrl: string;
  type: "image" | "video";
  status: "idle" | "uploading" | "success" | "error";
  progress: number;
  errorMsg?: string;
  checksum?: string;
  
  // Metadata
  width?: number;
  height?: number;
  duration?: number;
  posterBlob?: Blob;
  
  // Form Data
  title: string;
  alt_text: string;
  description: string;
  category_ids: string[];
  project_id: string;
  featured: boolean;
  sort_order: number;
  content_status: "draft" | "published" | "archived";
}

export default function YeniGaleriClient({ categories, projects }: { categories: Category[], projects: Project[] }) {
  const router = useRouter();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [globalUploading, setGlobalUploading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Global settings
  const [globalCategories, setGlobalCategories] = useState<string[]>([]);
  const [globalProject, setGlobalProject] = useState<string>("");
  const [globalStatus, setGlobalStatus] = useState<"draft" | "published" | "archived">("draft");

  const supabase = createClient();

  const calculateChecksum = async (file: File): Promise<string> => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  };

  const extractImageMeta = (file: File): Promise<{ width: number, height: number }> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.naturalWidth, height: img.naturalHeight });
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    });
  };

  const extractVideoMeta = (file: File): Promise<{ width: number, height: number, duration: number, posterBlob: Blob | undefined }> => {
    return new Promise((resolve) => {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        // Try to seek to 1 second or middle to grab a frame
        video.currentTime = Math.min(1, video.duration / 2);
      };
      video.onseeked = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 1600;
        let w = video.videoWidth;
        let h = video.videoHeight;
        
        if (w > MAX_WIDTH) {
          h = Math.round((MAX_WIDTH / w) * h);
          w = MAX_WIDTH;
        }
        canvas.width = w;
        canvas.height = h;
        
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(video, 0, 0, w, h);
          canvas.toBlob((blob) => {
            resolve({ width: video.videoWidth, height: video.videoHeight, duration: Math.round(video.duration), posterBlob: blob || undefined });
            URL.revokeObjectURL(video.src);
          }, "image/jpeg", 0.8);
        } else {
          resolve({ width: video.videoWidth, height: video.videoHeight, duration: Math.round(video.duration), posterBlob: undefined });
          URL.revokeObjectURL(video.src);
        }
      };
      video.onerror = () => {
        resolve({ width: 0, height: 0, duration: 0, posterBlob: undefined });
        URL.revokeObjectURL(video.src);
      };
      video.src = URL.createObjectURL(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files);
    
    if (files.length + selectedFiles.length > mediaConfig.batch.maxFilesPerUpload) {
      alert(`En fazla ${mediaConfig.batch.maxFilesPerUpload} dosya yükleyebilirsiniz.`);
      return;
    }

    const newItems: FileItem[] = [];

    for (const file of selectedFiles) {
      const isImg = (mediaConfig.limits.image.allowedMimeTypes as readonly string[]).includes(file.type);
      const isVid = (mediaConfig.limits.video.allowedMimeTypes as readonly string[]).includes(file.type);
      
      if (!isImg && !isVid) {
        alert(`${file.name} desteklenmeyen bir format.`);
        continue;
      }
      
      if (isImg && file.size > mediaConfig.limits.image.maxSizeBytes) {
        alert(`${file.name} 8MB'dan büyük olamaz.`);
        continue;
      }
      if (isVid && file.size > mediaConfig.limits.video.maxSizeBytes) {
        alert(`${file.name} 20MB'dan büyük olamaz.`);
        continue;
      }

      const id = crypto.randomUUID();
      const previewUrl = URL.createObjectURL(file);
      
      const item: FileItem = {
        id, file, previewUrl, type: isImg ? "image" : "video",
        status: "idle", progress: 0,
        title: file.name.split('.').slice(0, -1).join('.').substring(0, 120),
        alt_text: "", description: "",
        category_ids: [...globalCategories],
        project_id: globalProject,
        featured: false, sort_order: 0,
        content_status: globalStatus
      };

      try {
        item.checksum = await calculateChecksum(file);
        if (isImg) {
          const meta = await extractImageMeta(file);
          item.width = meta.width; item.height = meta.height;
        } else if (isVid) {
          const meta = await extractVideoMeta(file);
          item.width = meta.width; item.height = meta.height; item.duration = meta.duration; item.posterBlob = meta.posterBlob;
        }
      } catch (err) {
        console.error("Meta error", err);
      }
      
      newItems.push(item);
    }

    setFiles(prev => [...prev, ...newItems]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => {
      if (f.id === id) URL.revokeObjectURL(f.previewUrl);
      return f.id !== id;
    }));
  };

  const updateItem = (id: string, updates: Partial<FileItem>) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const uploadFiles = async () => {
    if (globalUploading || redirecting) return;
    setGlobalUploading(true);
    setSuccessMessage(null);

    let currentSuccessCount = 0;

    for (const item of files) {
      if (item.status === "success") {
        currentSuccessCount++;
        continue;
      }
      
      // Basic validation
      if (!item.title || item.title.length < 2) {
        updateItem(item.id, { status: "error", errorMsg: "Başlık yetersiz" });
        continue;
      }
      if (item.category_ids.length === 0) {
        updateItem(item.id, { status: "error", errorMsg: "Kategori seçiniz" });
        continue;
      }
      if (item.content_status === "published" && item.type === "image" && (!item.alt_text || item.alt_text.length < 5)) {
        updateItem(item.id, { status: "error", errorMsg: "Yayında için alt metin şart (en az 5)" });
        continue;
      }

      updateItem(item.id, { status: "uploading", progress: 10 });
      
      try {
        const ext = item.file.name.split('.').pop()?.toLowerCase() || "bin";
        const basePath = item.type === "image" ? mediaConfig.paths.imagePrefix : mediaConfig.paths.videoPrefix;
        const storagePath = `${basePath}/${item.id}.${ext}`;
        
        let posterStoragePath = null;
        if (item.type === "video" && item.posterBlob) {
          posterStoragePath = `${mediaConfig.paths.posterPrefix}/${item.id}.jpg`;
          const { error: posterUploadError } = await supabase.storage
            .from(mediaConfig.paths.bucket)
            .upload(posterStoragePath, item.posterBlob, { contentType: "image/jpeg", upsert: true });
            
          if (posterUploadError) {
             console.error("Poster upload failed:", posterUploadError);
             posterStoragePath = null; // Fallback without poster
          }
        }

        updateItem(item.id, { progress: 40 });

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from(mediaConfig.paths.bucket)
          .upload(storagePath, item.file, { contentType: item.file.type, upsert: true });

        if (uploadError) {
          throw new Error(uploadError.message);
        }

        updateItem(item.id, { progress: 80 });

        const { data: publicUrlData } = supabase.storage
          .from(mediaConfig.paths.bucket)
          .getPublicUrl(storagePath);

        const input: MediaCreateInput = {
          type: item.type,
          storage_path: storagePath,
          public_url: publicUrlData.publicUrl,
          title: item.title,
          alt_text: item.alt_text,
          description: item.description,
          project_id: item.project_id || null,
          status: item.content_status,
          featured: item.featured,
          sort_order: item.sort_order,
          mime_type: item.file.type,
          file_size: item.file.size,
          width: item.width,
          height: item.height,
          duration_seconds: item.duration,
          poster_path: posterStoragePath,
          checksum: item.checksum,
          category_ids: item.category_ids,
        };

        const result = await createMediaRecordAction(input);

        if (result.success) {
          updateItem(item.id, { status: "success", progress: 100 });
          currentSuccessCount++;
        } else if (result.error === "duplicate_found") {
          updateItem(item.id, { status: "error", errorMsg: "Bu dosya sistemde zaten mevcut." });
          // Cleanup storage since it's duplicate
          await supabase.storage.from(mediaConfig.paths.bucket).remove([storagePath]);
          if (posterStoragePath) await supabase.storage.from(mediaConfig.paths.bucket).remove([posterStoragePath]);
        } else {
          updateItem(item.id, { status: "error", errorMsg: result.error || "DB Kaydı Başarısız" });
          // Safe cleanup
          await supabase.storage.from(mediaConfig.paths.bucket).remove([storagePath]);
          if (posterStoragePath) await supabase.storage.from(mediaConfig.paths.bucket).remove([posterStoragePath]);
        }

      } catch (err: unknown) {
        const e = err as Error;
        updateItem(item.id, { status: "error", errorMsg: e.message || "Bilinmeyen Hata" });
      }
    }

    setGlobalUploading(false);

    if (files.length > 0 && currentSuccessCount === files.length) {
      setSuccessMessage(`${currentSuccessCount} medya başarıyla yüklendi.`);
      setRedirecting(true);
      setTimeout(() => {
        router.push("/admin/galeri");
        router.refresh();
      }, 1200);
    }
  };

  const applyGlobalDefaults = () => {
    setFiles(prev => prev.map(f => {
      if (f.status === "success") return f;
      return {
        ...f,
        category_ids: [...globalCategories],
        project_id: globalProject,
        content_status: globalStatus
      };
    }));
  };

  return (
    <div className="space-y-6">
      
      {/* Top controls: global settings & upload trigger */}
      <div className="bg-white p-6 rounded-md shadow-sm border border-stone-200">
        <h2 className="text-lg font-semibold text-stone-900 mb-4">Toplu Ayarlar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Varsayılan Kategoriler</label>
            <select 
              multiple 
              className="w-full text-sm rounded border-stone-300 focus:ring-forest focus:border-forest"
              value={globalCategories}
              onChange={(e) => setGlobalCategories(Array.from(e.target.selectedOptions, o => o.value))}
            >
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Varsayılan Proje</label>
            <select 
              className="w-full text-sm rounded border-stone-300 focus:ring-forest focus:border-forest"
              value={globalProject}
              onChange={(e) => setGlobalProject(e.target.value)}
            >
              <option value="">-- Proje Seç (İsteğe Bağlı) --</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">Varsayılan Durum</label>
            <select 
              className="w-full text-sm rounded border-stone-300 focus:ring-forest focus:border-forest"
              value={globalStatus}
              onChange={(e) => setGlobalStatus(e.target.value as "draft"|"published"|"archived")}
            >
              <option value="draft">Taslak</option>
              <option value="published">Yayında</option>
              <option value="archived">Arşiv</option>
            </select>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <button 
            type="button" 
            onClick={applyGlobalDefaults}
            className="text-sm font-medium text-forest hover:underline"
          >
            Aşağıdaki tüm dosyalara uygula
          </button>
          
          <input 
            type="file" 
            multiple 
            accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          <button 
            type="button" 
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded bg-stone-100 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-200"
          >
            <UploadCloud className="w-4 h-4" /> Dosya Seç
          </button>
        </div>
      </div>

      {/* Files List */}
      <div className="space-y-4">
        {files.map((item, idx) => (
          <div key={item.id} className="bg-white rounded-md border border-stone-200 p-4 flex flex-col md:flex-row gap-6 shadow-sm">
            {/* Preview Col */}
            <div className="w-full md:w-48 shrink-0 flex flex-col gap-2 relative">
              <div className="aspect-square bg-stone-100 rounded overflow-hidden relative border border-stone-200">
                {item.type === "image" ? (
                  <img src={item.previewUrl} alt={item.title} className="w-full h-full object-cover" />
                ) : (
                  <video src={item.previewUrl} className="w-full h-full object-cover" muted preload="metadata" />
                )}
                <div className="absolute top-1 left-1 bg-black/60 rounded px-1.5 py-0.5 text-[10px] text-white">
                  {item.type === "image" ? "FOTO" : "VİDEO"} - {(item.file.size / 1024 / 1024).toFixed(1)}MB
                </div>
              </div>
              
              {/* Status */}
              <div className="h-2 w-full bg-stone-100 rounded-full overflow-hidden mt-1">
                <div className={`h-full transition-all duration-300 ${item.status === 'error' ? 'bg-red-500' : item.status === 'success' ? 'bg-green-500' : 'bg-forest'}`} style={{ width: `${item.progress}%` }} />
              </div>
              {item.status === "error" && <p className="text-[10px] text-red-600 font-medium flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {item.errorMsg}</p>}
              {item.status === "success" && <p className="text-[10px] text-green-600 font-medium flex items-center gap-1"><CheckCircle2 className="w-3 h-3"/> Başarılı</p>}
              
              <button 
                type="button"
                onClick={() => removeFile(item.id)}
                disabled={item.status === "uploading"}
                className="absolute -top-3 -right-3 bg-white text-red-500 rounded-full p-1 shadow border hover:bg-red-50 disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Col */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-600">Başlık *</label>
                <input type="text" className="mt-1 w-full text-sm rounded border-stone-300" value={item.title} onChange={e => updateItem(item.id, { title: e.target.value })} disabled={item.status === "success" || item.status === "uploading"} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-600">Alt Metin {item.content_status === 'published' ? '*' : '(SEO/Erişilebilirlik)'}</label>
                <input type="text" className="mt-1 w-full text-sm rounded border-stone-300" value={item.alt_text} onChange={e => updateItem(item.id, { alt_text: e.target.value })} disabled={item.status === "success" || item.status === "uploading"} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-stone-600">Açıklama (opsiyonel)</label>
                <textarea rows={2} className="mt-1 w-full text-sm rounded border-stone-300" value={item.description} onChange={e => updateItem(item.id, { description: e.target.value })} disabled={item.status === "success" || item.status === "uploading"} />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600">Kategoriler *</label>
                <select multiple className="mt-1 w-full text-sm rounded border-stone-300 h-24" value={item.category_ids} onChange={e => updateItem(item.id, { category_ids: Array.from(e.target.selectedOptions, o => o.value) })} disabled={item.status === "success" || item.status === "uploading"}>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-stone-600">Bağlı Proje</label>
                  <select className="mt-1 w-full text-sm rounded border-stone-300" value={item.project_id} onChange={e => updateItem(item.id, { project_id: e.target.value })} disabled={item.status === "success" || item.status === "uploading"}>
                    <option value="">-- Yok --</option>
                    {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-600">Yayın Durumu</label>
                  <select className="mt-1 w-full text-sm rounded border-stone-300" value={item.content_status} onChange={e => updateItem(item.id, { content_status: e.target.value as "draft"|"published"|"archived" })} disabled={item.status === "success" || item.status === "uploading"}>
                    <option value="draft">Taslak</option>
                    <option value="published">Yayında</option>
                    <option value="archived">Arşiv</option>
                  </select>
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 text-sm text-stone-700">
                    <input type="checkbox" className="rounded text-forest focus:ring-forest" checked={item.featured} onChange={e => updateItem(item.id, { featured: e.target.checked })} disabled={item.status === "success" || item.status === "uploading"} />
                    Öne Çıkar
                  </label>
                  <label className="flex items-center gap-2 text-sm text-stone-700">
                    Sıra: 
                    <input type="number" className="w-16 rounded border-stone-300 px-2 py-1 text-sm" value={item.sort_order} onChange={e => updateItem(item.id, { sort_order: parseInt(e.target.value)||0 })} disabled={item.status === "success" || item.status === "uploading"} />
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}

        {files.length === 0 && (
          <div className="text-center py-12 bg-stone-50 border-2 border-dashed border-stone-200 rounded-md">
            <ImagesIcon className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <p className="text-stone-500 font-medium">Yüklenecek dosya seçilmedi.</p>
          </div>
        )}
      </div>

      {files.length > 0 && (
        <div className="sticky bottom-4 bg-white p-4 rounded-md shadow-lg border border-stone-200 flex items-center justify-between z-20">
          <div className="text-sm font-medium text-stone-600">
            {successMessage ? (
              <span className="text-green-600 font-semibold">{successMessage}</span>
            ) : (
              `Toplam: ${files.length} dosya | Başarılı: ${files.filter(f=>f.status==='success').length} | Hata: ${files.filter(f=>f.status==='error').length}`
            )}
          </div>
          <button
            onClick={uploadFiles}
            disabled={globalUploading || redirecting || files.every(f => f.status === "success")}
            className="inline-flex items-center gap-2 bg-forest text-white px-6 py-2 rounded font-medium hover:bg-forest/90 disabled:opacity-50"
          >
            {(globalUploading || redirecting) && <Loader2 className="w-4 h-4 animate-spin" />}
            {redirecting ? "Galeriye yönlendiriliyor..." : globalUploading ? "Yükleniyor..." : "Yüklemeyi Başlat"}
          </button>
        </div>
      )}
    </div>
  );
}

function ImagesIcon(props: React.SVGProps<SVGSVGElement>) {
  return <ImageIcon {...props} />;
}
