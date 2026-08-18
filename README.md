# Royal Peyzaj — Ankara Peyzaj Tasarım ve Uygulama

Royal Peyzaj, Ankara merkezli peyzaj tasarım, bahçe düzenleme, rulo çim, otomatik sulama ve bahçe bakım hizmetleri sunan bir kurumsal web sitesi projesidir. Modern, hızlı ve mobil öncelikli bir yaklaşımla geliştirilmiştir.

## Teknoloji Yığını
- **Framework:** Next.js 16 (App Router)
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

4. **Test ve Doğrulama:**
   ```bash
   npm run lint
   npm run verify:search
   npm run verify:videos
   ```

5. **Üretim (Production) Build Almak:**
   ```bash
   npm run build
   npm start
   ```

## Repository ve Yayınlama (Deployment)

**GitHub Repository:** `https://github.com/ysfmetu/royal`

### Vercel Deployment Adımları
1. Vercel Dashboard'a gidin: `https://vercel.com/new`
2. GitHub hesabınızla giriş yapın ve `ysfmetu/royal` repository'sini seçip **Import**'a basın.
3. Framework Preset olarak **Next.js**'i bırakın, Root Directory `./` kalsın.
4. **Environment Variables** bölümünden `NEXT_PUBLIC_SITE_URL` değişkenini tanımlayın (URL sonunda `/` olmadan, örneğin `https://royal-production-url.vercel.app`).
5. **Deploy** butonuna tıklayarak işlemi başlatın. 
6. Deployment tamamlandıktan sonra Vercel'in oluşturduğu veya bağladığınız custom domain adresini `NEXT_PUBLIC_SITE_URL` olarak Vercel ayarlarından güncelleyip **Redeploy** yapın.

## Önemli Notlar

- **Ham Kaynaklar ve Güvenlik:** Projeye ait ham medya dosyaları (`incoming/`, `content-assets/`), operasyonel raporlar ve hassas veriler (.env) bilinçli olarak Git repository'sine eklenmemiştir. Sadece optimize edilmiş public varlıklar GitHub üzerinde mevcuttur.
- **Admin ve Supabase:** Şu aşamada sitede herhangi bir Admin paneli veya Supabase entegrasyonu bulunmamaktadır, yapı statik veri yönetimiyle ilerlemektedir.
- **Medya Oynatımı:** Videolar web standardı olan yerel oynatıcı (native player) üzerinden kontrol edilmekte, otomatik oynatma (autoplay) yapılmamakta ve bant genişliği tasarrufu için `preload="none"` kullanılmaktadır. Her video için özel optimize edilmiş kapak fotoğrafı (poster) gösterilmektedir.
