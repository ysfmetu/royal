"use server";

import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { mediaCreateSchema, mediaUpdateSchema, MediaCreateInput } from "@/lib/validations/media";
import { revalidatePath } from "next/cache";

// Custom error handling mapping
function getErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return String(error);
}

export async function createMediaRecordAction(input: MediaCreateInput) {
  try {
    await requireAdmin();
    
    // Validate input
    const parsed = mediaCreateSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: "Validasyon hatası", details: parsed.error.flatten() };
    }
    
    const data = parsed.data;
    const supabase = await createClient();
    
    // Verify storage path security
    if (!data.storage_path.startsWith("gallery/images/") && 
        !data.storage_path.startsWith("gallery/videos/")) {
      return { success: false, error: "Geçersiz storage dizini" };
    }

    // Check duplicate checksum
    if (data.checksum) {
      const { data: existing } = await supabase
        .from("media")
        .select("id")
        .eq("checksum", data.checksum)
        .maybeSingle();
        
      if (existing) {
        return { success: false, error: "duplicate_found", id: existing.id };
      }
    }

    // Insert media
    const { data: mediaData, error: mediaError } = await supabase
      .from("media")
      .insert({
        type: data.type,
        storage_path: data.storage_path,
        public_url: data.public_url,
        title: data.title,
        alt_text: data.alt_text,
        description: data.description,
        project_id: data.project_id || null,
        status: data.status,
        featured: data.featured,
        sort_order: data.sort_order,
        mime_type: data.mime_type,
        file_size: data.file_size,
        width: data.width,
        height: data.height,
        duration_seconds: data.duration_seconds,
        poster_path: data.poster_path,
        checksum: data.checksum
      })
      .select("id")
      .single();

    if (mediaError || !mediaData) {
      console.error("Supabase insert error:", mediaError);
      return { success: false, error: "Medya kaydedilirken hata oluştu." };
    }

    // Insert categories
    if (data.category_ids && data.category_ids.length > 0) {
      const catInserts = data.category_ids.map(cId => ({
        media_id: mediaData.id,
        category_id: cId
      }));
      
      const { error: catError } = await supabase
        .from("media_categories")
        .insert(catInserts);
        
      if (catError) {
        console.error("Categories insert error:", catError);
        // Soft fail on categories, but log it
      }
    }

    revalidatePaths();
    return { success: true, id: mediaData.id };

  } catch (error) {
    console.error("createMediaRecordAction failed:", error);
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function updateMediaAction(formData: FormData) {
  const id = formData.get("id")?.toString()?.trim();
  
  if (!id) {
    return { success: false, error: "Medya ID bulunamadı." };
  }

  try {
    await requireAdmin();
    const supabase = await createClient();

    // 1. Fetch existing record from database first
    const { data: existingMedia, error: fetchError } = await supabase
      .from("media")
      .select(`*, media_categories (category_id)`)
      .eq("id", id)
      .single();

    if (fetchError || !existingMedia) {
      console.error("[updateMediaAction]", {
        stage: "fetch_existing",
        mediaId: id,
        error: fetchError?.message
      });
      return { success: false, error: "Medya kaydı bulunamadı." };
    }

    // 2. Extract and normalize inputs from FormData
    const title = formData.get("title")?.toString()?.trim();
    let alt_text = formData.get("alt_text")?.toString()?.trim() || null;
    if (alt_text === "") alt_text = null;
    
    let description = formData.get("description")?.toString()?.trim() || null;
    if (description === "") description = null;

    let project_id = formData.get("project_id")?.toString()?.trim() || null;
    if (project_id === "" || project_id === "none" || project_id === "null" || project_id === "undefined") {
      project_id = null;
    }

    const status = formData.get("status")?.toString()?.trim() || formData.get("content_status")?.toString()?.trim() || "draft";
    
    const sortOrderVal = formData.get("sort_order");
    let sort_order = 0;
    if (sortOrderVal !== null && sortOrderVal !== undefined && sortOrderVal !== "") {
      const parsed = parseInt(String(sortOrderVal), 10);
      sort_order = isNaN(parsed) ? -1 : parsed;
    }

    const featured_raw = formData.get("featured") || formData.get("is_featured");
    const featured = featured_raw !== null && featured_raw !== undefined && featured_raw !== "" && featured_raw !== "false";

    const category_ids = formData.getAll("category_ids")
      .map(String)
      .map((value) => value.trim())
      .filter(Boolean);

    // 3. Run Zod Validation on user-editable fields
    const updateInput = {
      id,
      title,
      alt_text,
      description,
      category_ids,
      project_id,
      status,
      featured,
      sort_order,
    };

    const parsed = mediaUpdateSchema.safeParse(updateInput);
    if (!parsed.success) {
      return {
        success: false,
        error: "Form alanlarını kontrol edin.",
        fieldErrors: parsed.error.flatten().fieldErrors
      };
    }

    // 4. Conditional Publishing Validation (only active when status = 'published')
    if (status === "published") {
      const fieldErrors: Record<string, string[]> = {};
      
      if (!title || title.trim().length === 0) {
        fieldErrors.title = ["Yayına almak için başlık girmelisiniz."];
      }
      if (!alt_text || alt_text.trim().length === 0) {
        fieldErrors.alt_text = ["Yayına almak için alt metin girmelisiniz."];
      }
      if (!category_ids || category_ids.length === 0) {
        fieldErrors.category_ids = ["Yayına almak için en az bir kategori seçmelisiniz."];
      }
      if (!existingMedia.storage_path) {
        fieldErrors.status = ["Medya dosya yolu (storage_path) mevcut değil. Yayına alınamaz."];
      }
      if (existingMedia.type === "video" && !existingMedia.poster_path) {
        fieldErrors.status = ["Video yayına alınmadan önce bir önizleme resmi (poster) oluşturulmalıdır."];
      }

      if (Object.keys(fieldErrors).length > 0) {
        return {
          success: false,
          error: "Form alanlarını kontrol edin.",
          fieldErrors
        };
      }
    }

    // 5. Verify Category UUIDs exist in database
    if (category_ids.length > 0) {
      const { data: dbCategories, error: catFetchError } = await supabase
        .from("categories")
        .select("id")
        .in("id", category_ids);

      if (catFetchError) {
        console.error("[updateMediaAction]", {
          stage: "categories_verification",
          mediaId: id,
          error: catFetchError.message
        });
        return { success: false, error: "Kategoriler doğrulanırken veritabanı hatası oluştu." };
      }

      const dbCatIds = dbCategories.map(c => c.id);
      const invalidCats = category_ids.filter(cId => !dbCatIds.includes(cId));
      if (invalidCats.length > 0) {
        return {
          success: false,
          error: "Form alanlarını kontrol edin.",
          fieldErrors: { category_ids: ["Seçilen bazı kategoriler sistemde bulunamadı."] }
        };
      }
    }

    // 6. Safe Category transaction handling
    // Store existing categories in memory for backup
    const existingCategoriesBackup = existingMedia.media_categories.map((mc: { category_id: string }) => mc.category_id);

    // Update media details
    const { error: updateError } = await supabase
      .from("media")
      .update({
        title,
        alt_text,
        description,
        project_id,
        status,
        featured,
        sort_order,
      })
      .eq("id", id);

    if (updateError) {
      console.error("[updateMediaAction]", {
        stage: "media_db_update",
        mediaId: id,
        error: updateError.message
      });
      return { success: false, error: "Medya bilgileri güncellenirken hata oluştu." };
    }

    // Delete old relationships for this media ONLY
    const { error: deleteCatsError } = await supabase
      .from("media_categories")
      .delete()
      .eq("media_id", id);

    if (deleteCatsError) {
      console.error("[updateMediaAction]", {
        stage: "categories_delete",
        mediaId: id,
        error: deleteCatsError.message
      });
      return { success: false, error: "Kategoriler güncellenirken hata oluştu." };
    }

    // Insert new relationships
    if (category_ids.length > 0) {
      const catInserts = category_ids.map(cId => ({
        media_id: id,
        category_id: cId
      }));
      const { error: insertCatsError } = await supabase
        .from("media_categories")
        .insert(catInserts);

      if (insertCatsError) {
        console.error("[updateMediaAction]", {
          stage: "categories_insert",
          mediaId: id,
          error: insertCatsError.message
        });

        // ROLLBACK: Try to restore original category associations
        if (existingCategoriesBackup.length > 0) {
          const restoreInserts = existingCategoriesBackup.map((cId: string) => ({
            media_id: id,
            category_id: cId
          }));
          const { error: restoreError } = await supabase
            .from("media_categories")
            .insert(restoreInserts);

          if (restoreError) {
            console.error("[CRITICAL][updateMediaAction] Rollback failed!", {
              stage: "categories_rollback",
              mediaId: id,
              error: restoreError.message,
              originalCategories: existingCategoriesBackup
            });
            return { success: false, error: "Kategoriler güncellenirken kritik hata oluştu. Lütfen yöneticiye başvurun." };
          }
        }
        return { success: false, error: "Kategoriler güncellenemedi, değişiklikler geri alındı." };
      }
    }

    // Get unique affected slugs for revalidation
    const { data: allCategories, error: allCatsError } = await supabase
      .from("categories")
      .select("id, slug");

    if (!allCatsError && allCategories) {
      const catMap = new Map<string, string>();
      allCategories.forEach(c => catMap.set(c.id, c.slug));

      const backupSlugs = existingCategoriesBackup
        .map((cId: string) => catMap.get(cId))
        .filter((slug?: string): slug is string => !!slug);

      const newSlugs = category_ids
        .map(cId => catMap.get(cId))
        .filter((slug?: string): slug is string => !!slug);

      const affectedSlugs = Array.from(new Set([...backupSlugs, ...newSlugs]));
      revalidatePaths(affectedSlugs);
    } else {
      revalidatePaths();
    }

    return { success: true };
  } catch (error) {
    console.error("[updateMediaAction]", {
      stage: "catch_block",
      mediaId: id,
      error: getErrorMessage(error)
    });
    return { success: false, error: "Güncelleme sırasında beklenmedik bir sistem hatası oluştu." };
  }
}

export async function archiveMediaAction(id: string) {
  try {
    await requireAdmin();
    const supabase = await createClient();
    const { error } = await supabase.from("media").update({ status: "archived" }).eq("id", id);
    if (error) throw error;
    revalidatePaths();
    return { success: true };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function publishMediaAction(id: string) {
  try {
    await requireAdmin();
    const supabase = await createClient();
    const { error } = await supabase.from("media").update({ status: "published" }).eq("id", id);
    if (error) throw error;
    revalidatePaths();
    return { success: true };
  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

export async function deleteMediaAction(id: string, titleConfirmation: string) {
  try {
    await requireAdmin();
    const supabase = await createClient();
    
    // 1. Fetch exact record
    const { data: media, error: fetchError } = await supabase
      .from("media")
      .select("title, storage_path, poster_path")
      .eq("id", id)
      .single();
      
    if (fetchError || !media) {
      return { success: false, error: "Kayıt bulunamadı." };
    }

    if (media.title !== titleConfirmation) {
      return { success: false, error: "Başlık eşleşmiyor. Silme reddedildi." };
    }

    // 2. Remove from storage exactly
    const toRemove = [media.storage_path];
    if (media.poster_path) {
      toRemove.push(media.poster_path);
    }

    const { error: storageError } = await supabase.storage.from("royal-media").remove(toRemove);
    
    if (storageError) {
      console.error("Storage delete error:", storageError);
      return { success: false, error: "Storage nesnesi silinemediği için kayıt korunmuştur." };
    }

    // 3. Delete from DB
    const { error: deleteError } = await supabase.from("media").delete().eq("id", id);
    if (deleteError) {
      return { success: false, error: "Veritabanından silinemedi." };
    }

    revalidatePaths();
    return { success: true };

  } catch (error) {
    return { success: false, error: getErrorMessage(error) };
  }
}

function revalidatePaths(slugs: string[] = []) {
  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  revalidatePath("/uygulamalar");
  
  slugs.forEach(slug => {
    revalidatePath(`/hizmetler/${slug}`);
  });
}

