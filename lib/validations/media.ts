import { z } from "zod";

export const mediaStatusEnum = z.enum(["draft", "published", "archived"]);

export const mediaCreateSchema = z.object({
  id: z.string().uuid().optional(),
  type: z.enum(["image", "video"]),
  storage_path: z.string().min(1),
  public_url: z.string().url(),
  title: z.string().min(2, "Başlık en az 2 karakter olmalıdır").max(120, "Başlık en fazla 120 karakter olmalıdır"),
  alt_text: z.string().min(5, "Alt metin en az 5 karakter olmalıdır").max(180, "Alt metin en fazla 180 karakter olmalıdır").optional().nullable(),
  description: z.string().max(600, "Açıklama en fazla 600 karakter olmalıdır").optional().nullable(),
  project_id: z.string().uuid().optional().nullable(),
  status: mediaStatusEnum.default("draft"),
  featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).default(0),
  mime_type: z.string().optional().nullable(),
  file_size: z.number().int().optional().nullable(),
  width: z.number().int().optional().nullable(),
  height: z.number().int().optional().nullable(),
  duration_seconds: z.number().int().optional().nullable(),
  poster_path: z.string().optional().nullable(),
  checksum: z.string().optional().nullable(),
  category_ids: z.array(z.string().uuid()).min(1, "En az bir kategori seçilmelidir"),
});

export const mediaUpdateSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(2, "Başlık en az 2 karakter olmalıdır").max(120, "Başlık en fazla 120 karakter olmalıdır"),
  alt_text: z.string().max(180, "Alt metin en fazla 180 karakter olmalıdır").optional().nullable(),
  description: z.string().max(600, "Açıklama en fazla 600 karakter olmalıdır").optional().nullable(),
  category_ids: z.array(z.string().uuid()).min(1, "En az bir kategori seçilmelidir"),
  project_id: z.string().uuid().optional().nullable(),
  status: mediaStatusEnum.default("draft"),
  featured: z.boolean().default(false),
  sort_order: z.number().int().min(0, "Sıralama negatif olamaz").default(0),
});

export type MediaCreateInput = z.infer<typeof mediaCreateSchema>;
export type MediaUpdateInput = z.infer<typeof mediaUpdateSchema>;

