-- =============================================================
-- Royal Peyzaj — Storage Limits & Security Update
-- Phase 9.3 Migration
-- =============================================================

-- Ensure idempotent execution using DO block
DO $$
BEGIN
  -- We assume 'royal-media' bucket was created in the previous migration,
  -- but we'll use an UPSERT approach just in case to set limits securely.
  
  INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  VALUES (
    'royal-media',
    'royal-media',
    true,
    20971520, -- 20 MB in bytes
    ARRAY[
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/avif',
      'video/mp4',
      'video/webm'
    ]::text[]
  )
  ON CONFLICT (id) DO UPDATE SET
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

END $$;

-- Drop existing policies if any to recreate them idempotently
-- We'll safely drop policies first, ignoring errors if they don't exist
do $$
begin
  drop policy if exists "royal_media_select_public" on storage.objects;
  drop policy if exists "royal_media_insert_admin" on storage.objects;
  drop policy if exists "royal_media_update_admin" on storage.objects;
  drop policy if exists "royal_media_delete_admin" on storage.objects;
end $$;

-- 1. Public can only read
CREATE POLICY "royal_media_select_public"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'royal-media');

-- 2. Only authenticated admins can upload
-- Ensuring the user cannot specify another bucket name, must use 'royal-media'
CREATE POLICY "royal_media_insert_admin"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'royal-media'
    AND public.is_admin()
  );

-- 3. Only admins can update
CREATE POLICY "royal_media_update_admin"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'royal-media'
    AND public.is_admin()
  );

-- 4. Only admins can delete
CREATE POLICY "royal_media_delete_admin"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'royal-media'
    AND public.is_admin()
  );
