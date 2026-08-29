# Supabase Kurulum Kılavuzu — Royal Peyzaj

Bu doküman, Royal Peyzaj projesinin Supabase altyapısını sıfırdan kurmak için adım adım talimatlar içerir.

## 1. Supabase Projesi Oluşturma

1. [supabase.com/dashboard](https://supabase.com/dashboard) adresine gidin.
2. **New Project** butonuna tıklayın.
3. Organization seçin (yoksa oluşturun).
4. Proje adı: `royal-peyzaj` (veya tercih ettiğiniz ad).
5. Veritabanı parolasını güvenli bir şekilde belirleyin ve saklayın.
6. Region: En yakın bölgeyi seçin (örn. `eu-central-1` veya `eu-west-1`).
7. **Create new project** ile oluşturun.

## 2. Project URL ve Key Bilgilerini Alma

Proje oluşturulduktan sonra:

1. **Settings → API** sayfasına gidin.
2. Aşağıdaki bilgileri not edin:

| Değişken | Konum |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project API keys → `anon` `public` |
| `SUPABASE_SERVICE_ROLE_KEY` | Project API keys → `service_role` `secret` |

> ⚠️ **Service role key'i asla client-side kodda veya `NEXT_PUBLIC_` değişkenlerinde kullanmayın.**

## 3. Migration Çalıştırma

Supabase Dashboard → **SQL Editor** sayfasını açın.

Aşağıdaki dosyanın içeriğini kopyalayıp SQL Editor'e yapıştırın ve çalıştırın:

```
supabase/migrations/20260820_royal_content_schema.sql
```

Bu migration şunları oluşturur:
- `content_status` ve `media_type` enum tipleri
- `admin_users`, `categories`, `projects`, `media` tabloları
- `project_categories`, `media_categories` join tabloları
- `is_admin()` fonksiyonu
- `set_updated_at()` trigger fonksiyonu
- RLS politikaları (tüm tablolarda)
- `royal-media` storage bucket ve politikaları
- 6 kategori seed verisi

## 4. Admin Kullanıcı Oluşturma

### 4a. Auth Kullanıcısı Oluşturma

1. **Authentication → Users** sayfasına gidin.
2. **Add user → Create new user** seçin.
3. Email ve şifre girin.
4. **Auto Confirm User** seçeneğini işaretleyin.
5. Kullanıcıyı oluşturun.
6. Oluşturulan kullanıcının **UUID** değerini kopyalayın.

### 4b. Admin Yetkisi Verme

SQL Editor'de aşağıdaki sorguyu çalıştırın (UUID'yi kendi değerinizle değiştirin):

```sql
insert into public.admin_users (user_id)
values ('BURAYA_AUTH_USER_UUID_YAZIN');
```

## 5. Email Signup Kapatma

Yalnızca bilinen admin kullanıcıların erişmesi için:

1. **Authentication → Providers** sayfasına gidin.
2. **Email** sağlayıcısında **Enable Sign Up** seçeneğini **kapatın**.
3. Böylece sadece mevcut kullanıcılar giriş yapabilir, yeni kayıt oluşturulamaz.

## 6. Environment Değişkenlerini Ayarlama

### Lokal Geliştirme

Proje kökünde `.env.local` dosyası oluşturun:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://PROJE_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

> ⚠️ `.env.local` zaten `.gitignore` kapsamındadır. Repository'ye push edilmez.

### Vercel Production

1. [vercel.com/dashboard](https://vercel.com/dashboard) → Projeniz → **Settings → Environment Variables**
2. Aşağıdaki değişkenleri ekleyin:

| Değişken | Ortam |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview, Development |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | Production (yalnızca) |

3. **Redeploy** yapın.

## 7. Storage Bucket Doğrulama

1. **Storage** sayfasına gidin.
2. `royal-media` bucket'ının oluşturulduğunu kontrol edin.
3. Bucket'ın **Public** olarak işaretlendiğini doğrulayın.
4. **Policies** sekmesinde 4 policy'nin (select, insert, update, delete) var olduğunu kontrol edin.

## 8. RLS Testleri

SQL Editor'de aşağıdaki sorguları çalıştırarak RLS'in doğru çalıştığını doğrulayın:

```sql
-- Kategorilerin okunabildiğini kontrol et
select * from public.categories order by sort_order;

-- Yayınlanmamış projeler görünmemeli (boş dönmeli)
-- Anon role ile test etmek için:
set role anon;
select * from public.projects; -- Boş dönmeli (henüz published yok)
reset role;

-- Admin tablosu anon'a kapalı olmalı
set role anon;
select * from public.admin_users; -- Hata vermeli
reset role;
```

## 9. Lokal Doğrulama

```bash
# Statik altyapı kontrolü
npm run verify:supabase

# Lint
npm run lint

# Build (Supabase env olmadan bile çalışmalı)
npm run build
```

## Önerilen Dosya Yolu Yapısı (Storage)

```
royal-media/
├── projects/
│   └── [project-id]/
│       ├── images/
│       └── videos/
├── gallery/
│   ├── images/
│   └── videos/
└── posters/
```

## Sorun Giderme

| Sorun | Çözüm |
|-------|-------|
| Build hata veriyor | Supabase env değişkenleri olmadan build çalışmalı. Repository fonksiyonları boş dizi/null döndürür. |
| RLS hataları | Migration'ın tamamının çalıştırıldığından emin olun. |
| Storage policy hatası | `is_admin()` fonksiyonunun mevcut olduğunu kontrol edin. |
| Admin girişi çalışmıyor | `admin_users` tablosunda doğru UUID'nin olduğunu kontrol edin. |
