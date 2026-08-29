-- =============================================================
-- Royal Peyzaj — Content Schema Migration
-- Created: 2026-08-20
-- =============================================================

-- -------------------------------------------------------------
-- 1. ENUM TYPES
-- -------------------------------------------------------------
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.media_type as enum ('image', 'video');

-- -------------------------------------------------------------
-- 2. HELPER FUNCTIONS
-- -------------------------------------------------------------

-- Auto-update updated_at timestamp
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Check if current user is an admin
create or replace function public.is_admin()
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  return exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
end;
$$;

-- -------------------------------------------------------------
-- 3. TABLES
-- -------------------------------------------------------------

-- Admin users (links to Supabase Auth)
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Categories
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- Projects
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  short_description text,
  description text,
  district text,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0,
  featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- Project ↔ Category (many-to-many)
create table public.project_categories (
  project_id uuid references public.projects(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  primary key (project_id, category_id)
);

-- Media
create table public.media (
  id uuid primary key default gen_random_uuid(),
  type public.media_type not null,
  storage_path text unique not null,
  public_url text not null,
  title text not null,
  alt_text text,
  description text,
  project_id uuid references public.projects(id) on delete set null,
  status public.content_status not null default 'draft',
  featured boolean not null default false,
  sort_order integer not null default 0,
  mime_type text,
  file_size bigint,
  width integer,
  height integer,
  duration_seconds integer,
  poster_path text,
  checksum text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_media_checksum on public.media(checksum) where checksum is not null;
create index idx_media_project on public.media(project_id) where project_id is not null;
create index idx_media_status on public.media(status);

create trigger media_updated_at
  before update on public.media
  for each row execute function public.set_updated_at();

-- Media ↔ Category (many-to-many)
create table public.media_categories (
  media_id uuid references public.media(id) on delete cascade,
  category_id uuid references public.categories(id) on delete cascade,
  primary key (media_id, category_id)
);

-- -------------------------------------------------------------
-- 4. ROW LEVEL SECURITY
-- -------------------------------------------------------------

-- Enable RLS on all tables
alter table public.admin_users enable row level security;
alter table public.categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_categories enable row level security;
alter table public.media enable row level security;
alter table public.media_categories enable row level security;

-- ---- admin_users ----
-- No public read access. Admin can see own record.
create policy "admin_users_select_own"
  on public.admin_users for select
  to authenticated
  using (user_id = auth.uid());

-- ---- categories ----
-- Anyone can read categories
create policy "categories_select_public"
  on public.categories for select
  to anon, authenticated
  using (true);

-- Admin can manage categories
create policy "categories_insert_admin"
  on public.categories for insert
  to authenticated
  with check (public.is_admin());

create policy "categories_update_admin"
  on public.categories for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "categories_delete_admin"
  on public.categories for delete
  to authenticated
  using (public.is_admin());

-- ---- projects ----
-- Public can read published projects only
create policy "projects_select_public"
  on public.projects for select
  to anon
  using (status = 'published');

-- Admin can read all projects
create policy "projects_select_admin"
  on public.projects for select
  to authenticated
  using (public.is_admin());

-- Admin can manage projects
create policy "projects_insert_admin"
  on public.projects for insert
  to authenticated
  with check (public.is_admin());

create policy "projects_update_admin"
  on public.projects for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "projects_delete_admin"
  on public.projects for delete
  to authenticated
  using (public.is_admin());

-- ---- project_categories ----
-- Public can read join rows for published projects
create policy "project_categories_select_public"
  on public.project_categories for select
  to anon
  using (
    exists (
      select 1 from public.projects
      where projects.id = project_id
        and projects.status = 'published'
    )
  );

-- Admin can read all join rows
create policy "project_categories_select_admin"
  on public.project_categories for select
  to authenticated
  using (public.is_admin());

-- Admin can manage join rows
create policy "project_categories_insert_admin"
  on public.project_categories for insert
  to authenticated
  with check (public.is_admin());

create policy "project_categories_delete_admin"
  on public.project_categories for delete
  to authenticated
  using (public.is_admin());

-- ---- media ----
-- Public can read published media only
create policy "media_select_public"
  on public.media for select
  to anon
  using (status = 'published');

-- Admin can read all media
create policy "media_select_admin"
  on public.media for select
  to authenticated
  using (public.is_admin());

-- Admin can manage media
create policy "media_insert_admin"
  on public.media for insert
  to authenticated
  with check (public.is_admin());

create policy "media_update_admin"
  on public.media for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "media_delete_admin"
  on public.media for delete
  to authenticated
  using (public.is_admin());

-- ---- media_categories ----
-- Public can read join rows for published media
create policy "media_categories_select_public"
  on public.media_categories for select
  to anon
  using (
    exists (
      select 1 from public.media
      where media.id = media_id
        and media.status = 'published'
    )
  );

-- Admin can read all join rows
create policy "media_categories_select_admin"
  on public.media_categories for select
  to authenticated
  using (public.is_admin());

-- Admin can manage join rows
create policy "media_categories_insert_admin"
  on public.media_categories for insert
  to authenticated
  with check (public.is_admin());

create policy "media_categories_delete_admin"
  on public.media_categories for delete
  to authenticated
  using (public.is_admin());

-- -------------------------------------------------------------
-- 5. SEED CATEGORIES
-- -------------------------------------------------------------
insert into public.categories (slug, name, description, sort_order) values
  ('yuzme-havuzu', 'Yüzme Havuzu', 'Yüzme havuzu yapımı, havuz çevresi ve tamamlanmış havuz uygulamaları.', 1),
  ('selale', 'Şelale', 'Dekoratif şelale ve su hareketi uygulamaları.', 2),
  ('yapay-kaya', 'Yapay Kaya', 'Yapay kaya, kaya görünümlü dekorasyon ve havuz çevresi uygulamaları.', 3),
  ('dis-cephe', 'Dış Cephe', 'Bina çevresi, dış cephe ve çevre düzenleme uygulamaları.', 4),
  ('kilit-tasi', 'Kilit Taşı', 'Araç ve yaya alanlarında gerçekleştirilen kilit taşı döşeme uygulamaları.', 5),
  ('bordur-tasi', 'Bordür Taşı', 'Yol, yürüyüş alanı ve peyzaj sınırlarında kullanılan bordür taşı uygulamaları.', 6);

-- -------------------------------------------------------------
-- 6. STORAGE BUCKET & POLICIES
-- -------------------------------------------------------------

-- Create the storage bucket for media uploads
-- Note: This uses Supabase's storage schema. Run in the SQL editor.
insert into storage.buckets (id, name, public)
values ('royal-media', 'royal-media', true)
on conflict (id) do nothing;

-- Allow public read access to published media files
create policy "royal_media_select_public"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'royal-media');

-- Allow admin users to upload files
create policy "royal_media_insert_admin"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'royal-media'
    and public.is_admin()
  );

-- Allow admin users to update files
create policy "royal_media_update_admin"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'royal-media'
    and public.is_admin()
  );

-- Allow admin users to delete files
create policy "royal_media_delete_admin"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'royal-media'
    and public.is_admin()
  );
