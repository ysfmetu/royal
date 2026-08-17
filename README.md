# Royal Peyzaj — Ankara Peyzaj Tasarım ve Uygulama

Royal Peyzaj, Ankara merkezli peyzaj tasarım, bahçe düzenleme, rulo çim, otomatik sulama ve bahçe bakım hizmetleri sunan bir kurumsal web sitesi projesidir. Modern, hızlı ve mobil öncelikli bir yaklaşımla geliştirilmiştir.

## Teknoloji Yığını
- **Framework:** Next.js 14/15 (App Router)
- **Dil:** TypeScript
- **Stil:** Tailwind CSS v4
- **İkonlar:** Lucide React
- **Render Stratejisi:** Tamamen Statik SSG (Static Site Generation)

## Kurulum ve Çalıştırma

1. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

2. **Ortam Değişkenlerini (Environment Variables) Ayarlayın:**
   Projeyi çalıştırmadan önce root dizininde `.env.local` dosyası oluşturun ve `.env.example` dosyasındaki şablonu kopyalayarak kendi site URL'inizi girin.

   ```env
   # Local geliştirme için
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   
   # Yayına alırken gerçek domaini kullanın (sonunda eğik çizgi olmadan)
   # NEXT_PUBLIC_SITE_URL=https://royalpeyzaj.com.tr
   ```

3. **Geliştirme Ortamını Başlatın:**
   ```bash
   npm run dev
   ```

4. **Üretim (Production) Build Almak:**
   ```bash
   npm run build
   npm start
   ```

## Üretim Öncesi (Pre-Production) Kontrol Listesi

Site yayına (production) alınmadan önce aşağıdaki adımların tamamlanması gerekir:

- [ ] **Gerçek Domain:** `.env.local` içinde veya hosting platformu (Vercel vb.) environment ayarlarında `NEXT_PUBLIC_SITE_URL` gerçek domaine (örn. `https://royalpeyzaj.com.tr`) ayarlanmalıdır. Sitenin canonical, robots ve sitemap davranışlarının production ortamında doğru çalışması için gerçek domain girilmeden kontrol yapılmalıdır.
- [ ] **Görsellerin Güncellenmesi:** Sitede bulunan yapay zeka (AI) üretimi temsilî proje fotoğrafları, Royal Peyzaj'ın gerçek müşteri projeleri ve fotoğraflarıyla değiştirilmelidir (`public/images/`).
- [ ] **Güvenlik Başlıkları (CSP):** `next.config.ts` içinde temel güvenlik başlıkları mevcuttur ancak Content-Security-Policy (CSP), gerçek deployment ortamı ve Next.js nonce stratejisi belirlendikten sonra ayrıca yapılandırılmalıdır.
- [ ] **Hukuki Sayfalar:** Footer'daki `Gizlilik Politikası` ve `KVKK` linkleri şu an pasiftir. İleriki aşamalarda ilgili avukat veya hukuk danışmanı tarafından hazırlanmış profesyonel metinler ile `/kvkk` ve `/gizlilik-politikasi` rotaları oluşturulmalıdır.
- [ ] **PWA ve Manifest:** Projede `manifest.webmanifest` bulunmaktadır ancak service worker ve offline PWA desteği yoktur. Sadece temel web app metadata ve mobil tarayıcı görünümü sağlar.
- [ ] **İletişim Formu ve KVKK:** İletişim formu bilgileri site sunucusunda veya veritabanında saklamaz. Kullanıcı bilgileri formda doldurulduktan sonra WhatsApp'a geçmeden önce bizzat kullanıcının onayıyla (gönderimi tamamlamasıyla) iletilir. Ancak bu teknik davranış tek başına eksiksiz bir KVKK/GDPR uyumluluk garantisi olarak sunulmamalıdır, hukuki altyapıyla desteklenmelidir.

## Yapı ve İçerik

Projenin içerikleri (veri tabanı olmadan) şu an için TypeScript dosyaları üzerinden yönetilmektedir:
- `data/contact.ts` - Firma bilgileri (ilçe, iletişim)
- `data/navigation.ts` - Menü linkleri
- `data/services.ts` - Hizmet tanımları (Slug, SEO ve içerik)
- `data/projects.ts` - Portfolyo projeleri
- `data/articles.ts` - Peyzaj Rehberi (Blog) makaleleri
- `data/faq.ts` - Sıkça sorulan sorular
- `config/site.ts` - Merkezi site URL, dil, bölge ve WhatsApp numaraları konfigürasyonu
